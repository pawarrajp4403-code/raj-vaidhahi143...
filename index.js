import express from 'express';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR =
  path.basename(__dirname) === 'server' ? path.resolve(__dirname, '..') : __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'server', 'data');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = fsSync.existsSync(path.join(ROOT_DIR, 'public'))
  ? path.join(ROOT_DIR, 'public')
  : ROOT_DIR;

const PORT = Number(process.env.PORT || 5000);

await fs.mkdir(DATA_DIR, { recursive: true });

// Storage layer: uses Node's built-in SQLite (node:sqlite) when available,
// with a clean atomic JSON datastore fallback for maximum compatibility.
async function createStore() {
  try {
    const sqliteModule = await import('node:sqlite');
    const DatabaseSync = sqliteModule.DatabaseSync;
    const dbPath = path.join(DATA_DIR, 'wedding.sqlite');
    const db = new DatabaseSync(dbPath);

    db.exec(`
      CREATE TABLE IF NOT EXISTS rsvps (
        id TEXT PRIMARY KEY,
        guest_name TEXT NOT NULL,
        mobile_number TEXT NOT NULL,
        number_of_guests INTEGER NOT NULL,
        attendance TEXT NOT NULL CHECK(attendance IN ('accept', 'decline')),
        message TEXT DEFAULT '',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);

    const insertRsvpStmt = db.prepare(`
      INSERT INTO rsvps (id, guest_name, mobile_number, number_of_guests, attendance, message, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    const listRsvpsStmt = db.prepare(`
      SELECT id, guest_name AS guestName, mobile_number AS mobileNumber,
             number_of_guests AS numberOfGuests, attendance, message, created_at AS createdAt
      FROM rsvps
      ORDER BY created_at DESC
    `);
    const deleteRsvpStmt = db.prepare(`DELETE FROM rsvps WHERE id = ?`);
    const getSettingStmt = db.prepare(`SELECT value, updated_at AS updatedAt FROM settings WHERE key = ?`);
    const upsertSettingStmt = db.prepare(`
      INSERT INTO settings (key, value, updated_at)
      VALUES (?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
    `);
    const deleteSettingStmt = db.prepare(`DELETE FROM settings WHERE key = ?`);

    return {
      engine: 'sqlite',
      async listRsvps() {
        return listRsvpsStmt.all();
      },
      async addRsvp(record) {
        insertRsvpStmt.run(
          record.id,
          record.guestName,
          record.mobileNumber,
          record.numberOfGuests,
          record.attendance,
          record.message,
          record.createdAt
        );
        return record;
      },
      async deleteRsvp(id) {
        const result = deleteRsvpStmt.run(id);
        return (result?.changes || 0) > 0;
      },
      async getConfig() {
        const row = getSettingStmt.get('wedding_config');
        if (!row) return null;
        return { config: JSON.parse(row.value), updatedAt: row.updatedAt };
      },
      async saveConfig(config) {
        const now = new Date().toISOString();
        upsertSettingStmt.run('wedding_config', JSON.stringify(config), now);
        return { config, updatedAt: now };
      },
      async resetConfig() {
        deleteSettingStmt.run('wedding_config');
      },
    };
  } catch (err) {
    console.warn('[storage] node:sqlite unavailable, using atomic JSON store:', err.message);
    const rsvpFile = path.join(DATA_DIR, 'rsvps.json');
    const configFile = path.join(DATA_DIR, 'wedding-config.json');

    let writeQueue = Promise.resolve();
    const enqueue = (fn) => {
      writeQueue = writeQueue.then(fn, fn);
      return writeQueue;
    };

    const readJson = async (file, fallback) => {
      try {
        const raw = await fs.readFile(file, 'utf8');
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    };

    const writeJsonAtomic = async (file, data) => {
      const tmp = `${file}.${crypto.randomUUID()}.tmp`;
      await fs.writeFile(tmp, JSON.stringify(data, null, 2), 'utf8');
      await fs.rename(tmp, file);
    };

    return {
      engine: 'json-file',
      async listRsvps() {
        const list = await readJson(rsvpFile, []);
        return list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
      },
      async addRsvp(record) {
        return enqueue(async () => {
          const list = await readJson(rsvpFile, []);
          list.unshift(record);
          await writeJsonAtomic(rsvpFile, list);
          return record;
        });
      },
      async deleteRsvp(id) {
        return enqueue(async () => {
          const list = await readJson(rsvpFile, []);
          const next = list.filter((item) => item.id !== id);
          if (next.length === list.length) return false;
          await writeJsonAtomic(rsvpFile, next);
          return true;
        });
      },
      async getConfig() {
        return readJson(configFile, null);
      },
      async saveConfig(config) {
        const payload = { config, updatedAt: new Date().toISOString() };
        await enqueue(() => writeJsonAtomic(configFile, payload));
        return payload;
      },
      async resetConfig() {
        await enqueue(async () => {
          await fs.rm(configFile, { force: true });
        });
      },
    };
  }
}

const store = await createStore();

function computeStats(rsvps) {
  let attendingCount = 0;
  let declinedCount = 0;
  let totalGuestsAttending = 0;

  for (const r of rsvps) {
    if (r.attendance === 'accept') {
      attendingCount += 1;
      totalGuestsAttending += Number(r.numberOfGuests) || 1;
    } else {
      declinedCount += 1;
    }
  }

  return {
    totalResponses: rsvps.length,
    attendingCount,
    declinedCount,
    totalGuestsAttending,
  };
}

const app = express();
app.use(express.json({ limit: '15mb' }));

// Handle malformed JSON payloads cleanly
app.use((err, _req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: 'Invalid JSON payload.' });
  }
  return next(err);
});

app.get('/api/health', async (_req, res) => {
  res.json({
    ok: true,
    service: 'raj-vaidhahi-wedding-api',
    database: store.engine,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/rsvps', async (_req, res) => {
  try {
    const rsvps = await store.listRsvps();
    res.json({
      success: true,
      rsvps,
      stats: computeStats(rsvps),
    });
  } catch (err) {
    console.error('GET /api/rsvps failed:', err);
    res.status(500).json({ success: false, error: 'Failed to load RSVP records.' });
  }
});

app.post('/api/rsvp', async (req, res) => {
  try {
    const guestName = String(req.body?.guestName || '').trim();
    const rawMobile = String(req.body?.mobileNumber || '').trim();
    const attendance = req.body?.attendance === 'decline' ? 'decline' : req.body?.attendance === 'accept' ? 'accept' : '';
    const message = String(req.body?.message || '').trim().slice(0, 800);
    const parsedGuests = Number.parseInt(req.body?.numberOfGuests ?? '1', 10);

    if (guestName.length < 2 || guestName.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid guest name (2–100 characters).',
      });
    }

    const digitsOnly = rawMobile.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid mobile number (7–15 digits).',
      });
    }

    if (!attendance) {
      return res.status(400).json({
        success: false,
        error: 'Please choose either Joyfully Accept or Regretfully Decline.',
      });
    }

    const numberOfGuests =
      attendance === 'decline'
        ? 0
        : Number.isFinite(parsedGuests) && parsedGuests >= 1 && parsedGuests <= 25
          ? parsedGuests
          : 1;

    const record = {
      id: crypto.randomUUID(),
      guestName,
      mobileNumber: rawMobile,
      numberOfGuests,
      attendance,
      message,
      createdAt: new Date().toISOString(),
    };

    await store.addRsvp(record);
    const rsvps = await store.listRsvps();

    return res.status(201).json({
      success: true,
      rsvp: record,
      stats: computeStats(rsvps),
    });
  } catch (err) {
    console.error('POST /api/rsvp failed:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to save RSVP to the database right now.',
    });
  }
});

app.delete('/api/rsvps/:id', async (req, res) => {
  try {
    const removed = await store.deleteRsvp(req.params.id);
    if (!removed) {
      return res.status(404).json({ success: false, error: 'RSVP entry not found.' });
    }
    const rsvps = await store.listRsvps();
    return res.json({ success: true, stats: computeStats(rsvps) });
  } catch (err) {
    console.error('DELETE /api/rsvps/:id failed:', err);
    return res.status(500).json({ success: false, error: 'Failed to delete RSVP entry.' });
  }
});

app.get('/api/wedding-config', async (_req, res) => {
  try {
    const saved = await store.getConfig();
    if (!saved) {
      return res.json({ success: true, hasOverrides: false, config: null });
    }
    return res.json({
      success: true,
      hasOverrides: true,
      config: saved.config,
      updatedAt: saved.updatedAt,
    });
  } catch (err) {
    console.error('GET /api/wedding-config failed:', err);
    return res.status(500).json({ success: false, error: 'Failed to load wedding configuration.' });
  }
});

app.put('/api/wedding-config', async (req, res) => {
  try {
    const config = req.body?.config;
    if (!config || typeof config !== 'object') {
      return res.status(400).json({ success: false, error: 'Invalid configuration payload.' });
    }
    const saved = await store.saveConfig(config);
    return res.json({ success: true, ...saved });
  } catch (err) {
    console.error('PUT /api/wedding-config failed:', err);
    return res.status(500).json({ success: false, error: 'Failed to save wedding configuration.' });
  }
});

app.delete('/api/wedding-config', async (_req, res) => {
  try {
    await store.resetConfig();
    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/wedding-config failed:', err);
    return res.status(500).json({ success: false, error: 'Failed to reset configuration.' });
  }
});

// Serve public assets and production Vite build
if (fsSync.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { maxAge: '1h' }));
  app.use('/images', express.static(path.join(PUBLIC_DIR, 'images'), { maxAge: '7d' }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} else {
  app.use(express.static(PUBLIC_DIR));
  app.get('/', (_req, res) => {
    res.send(
      '<h1>Raj & Vaidhahi Wedding API Running</h1><p>Run <code>npm run dev</code> for Vite dev server or <code>npm run build</code> to serve the built app.</p>'
    );
  });
}

app.listen(PORT, () => {
  console.log(`[Raj ❤️ Vaidhahi Server] Listening on http://localhost:${PORT} (DB: ${store.engine})`);
});
