import React, { useEffect, useState } from 'react';
import {
  X,
  Save,
  RotateCcw,
  Loader2,
  Upload,
  Check,
  AlertCircle,
} from 'lucide-react';

const TABS = [
  { id: 'general', label: 'Date & Hero' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'story', label: 'Our Story' },
  { id: 'ceremonies', label: 'Ceremonies' },
  { id: 'venue', label: 'Venue & Map' },
  { id: 'families', label: 'Families' },
];

export function StudioEditorModal({
  isOpen,
  initialTab = 'general',
  config,
  onClose,
  onSaveConfig,
  onResetConfig,
}) {
  const [activeTab, setActiveTab] = useState(initialTab || 'general');
  const [draft, setDraft] = useState(config);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(structuredClone(config));
      setActiveTab(initialTab || 'general');
      setStatusMsg('');
      setErrorMsg('');
    }
    // Only reset draft & banners when opening the modal or switching initialTab,
    // not right after handleSaveConfig updates config in parent App.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      await onSaveConfig(draft);
      setStatusMsg('Wedding details saved successfully!');
    } catch (err) {
      setErrorMsg(err.message || 'Could not save to server.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      const next = await onResetConfig();
      if (next) setDraft(structuredClone(next));
      setStatusMsg('Reset back to clean default placeholders.');
    } catch (err) {
      setErrorMsg(err.message || 'Could not reset configuration.');
    } finally {
      setSaving(false);
    }
  };

  const handleImageFile = (side, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const targetW = Math.max(1, Math.round((img.width || maxDim) * scale));
        const targetH = Math.max(1, Math.round((img.height || maxDim) * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, targetW, targetH);
          const compressed = canvas.toDataURL('image/jpeg', 0.88);
          setDraft((prev) => ({
            ...prev,
            portraits: {
              ...prev.portraits,
              [side]: {
                ...prev.portraits[side],
                imageUrl: compressed,
                badge: 'Custom Uploaded Photo',
                isPlaceholder: false,
              },
            },
          }));
        }
      };
      img.onerror = () => {
        setDraft((prev) => ({
          ...prev,
          portraits: {
            ...prev.portraits,
            [side]: {
              ...prev.portraits[side],
              imageUrl: rawUrl,
              badge: 'Custom Uploaded Photo',
              isPlaceholder: false,
            },
          },
        }));
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(940px, 96vw)',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '22px',
          background: '#FCF9F2',
          border: '1.5px solid #D4AF37',
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.72)',
          overflow: 'hidden',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            flexShrink: 0,
            background: 'linear-gradient(135deg, #5A0F24, #2B0510)',
            color: '#F6E7C1',
            padding: '1rem 1.4rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(212, 175, 55, 0.45)',
          }}
        >
          <div>
            <div className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, letterSpacing: '0.1em' }}>
              COUPLE&apos;S INVITATION STUDIO
            </div>
            <div style={{ fontSize: '0.78rem', opacity: 0.82 }}>
              Customize wedding details, dates, venue, and upload personal portraits
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio editor"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid rgba(243, 223, 172, 0.45)',
              background: 'rgba(255,255,255,0.08)',
              color: '#F6E7C1',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div
          style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.75rem 1rem',
            background: '#F4ECDD',
            borderBottom: '1px solid rgba(212, 175, 55, 0.35)',
            overflowX: 'auto',
          }}
        >
          {TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                style={{
                  padding: '0.48rem 0.9rem',
                  borderRadius: '999px',
                  border: active ? '1px solid #B68A28' : '1px solid transparent',
                  background: active ? '#5A0F24' : 'transparent',
                  color: active ? '#F6E7C1' : '#5A0F24',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div style={{ padding: '1.3rem 1.4rem', overflowY: 'auto', flex: 1 }}>
          {statusMsg && (
            <div style={alertBoxStyle('#1E6E46', 'rgba(30, 110, 70, 0.1)')}>
              <Check size={16} />
              <span>{statusMsg}</span>
            </div>
          )}
          {errorMsg && (
            <div style={alertBoxStyle('#8E1B2B', 'rgba(180, 42, 42, 0.1)')}>
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {activeTab === 'general' && (
            <div style={stackStyle}>
              <Field
                label="Groom Name"
                value={draft.couple.groomName}
                onChange={(v) => {
                  const bride = draft.couple.brideName || 'Vaidhahi';
                  const gInit = (v.trim()[0] || 'R').toUpperCase();
                  const bInit = (bride.trim()[0] || 'V').toUpperCase();
                  setDraft({
                    ...draft,
                    couple: { ...draft.couple, groomName: v, monogram: `${gInit} & ${bInit}` },
                    portraits: {
                      ...draft.portraits,
                      groom: { ...draft.portraits.groom, name: v },
                    },
                    closing: { ...draft.closing, coupleLine: `${v.toUpperCase()} ❤️ ${bride.toUpperCase()}` },
                  });
                }}
              />
              <Field
                label="Bride Name"
                value={draft.couple.brideName}
                onChange={(v) => {
                  const groom = draft.couple.groomName || 'Raj';
                  const gInit = (groom.trim()[0] || 'R').toUpperCase();
                  const bInit = (v.trim()[0] || 'V').toUpperCase();
                  setDraft({
                    ...draft,
                    couple: { ...draft.couple, brideName: v, monogram: `${gInit} & ${bInit}` },
                    portraits: {
                      ...draft.portraits,
                      bride: { ...draft.portraits.bride, name: v },
                    },
                    closing: { ...draft.closing, coupleLine: `${groom.toUpperCase()} ❤️ ${v.toUpperCase()}` },
                  });
                }}
              />
              <Field
                label="Wedding Date & Time (ISO format for Live Countdown)"
                type="datetime-local"
                value={toDatetimeLocal(draft.couple.weddingDateISO)}
                onChange={(v) => {
                  if (!v) return;
                  const parsed = new Date(v);
                  if (Number.isNaN(parsed.getTime())) return;
                  setDraft({
                    ...draft,
                    couple: {
                      ...draft.couple,
                      weddingDateISO: parsed.toISOString(),
                      isDateConfirmed: true,
                    },
                  });
                }}
              />
              <Field
                label="Displayed Wedding Date Label"
                value={draft.couple.weddingDateLabel}
                onChange={(v) => setDraft({ ...draft, couple: { ...draft.couple, weddingDateLabel: v } })}
              />
              <Field
                label="Hero Subtitle"
                value={draft.couple.heroSubtext}
                onChange={(v) => setDraft({ ...draft, couple: { ...draft.couple, heroSubtext: v } })}
              />
              <Field
                label="Custom Wedding Music URL (optional MP3 — leave blank for built-in Raga music)"
                value={draft.music?.customAudioUrl || ''}
                onChange={(v) => setDraft({ ...draft, music: { ...draft.music, customAudioUrl: v } })}
              />
            </div>
          )}

          {activeTab === 'portraits' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.2rem' }}>
              {['groom', 'bride'].map((side) => {
                const p = draft.portraits[side];
                return (
                  <div key={side} style={panelBoxStyle}>
                    <h4 style={{ margin: '0 0 0.8rem', color: '#4A091B' }}>{p.title} ({p.name})</h4>
                    <Field
                      label="Subtitle / Parent Note"
                      value={p.subtitle}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          portraits: { ...draft.portraits, [side]: { ...p, subtitle: v } },
                        })
                      }
                    />
                    <Field
                      label="Photo URL (or upload below)"
                      value={p.imageUrl}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          portraits: {
                            ...draft.portraits,
                            [side]: { ...p, imageUrl: v, badge: v ? 'Custom Portrait' : 'Editable Portrait Slot' },
                          },
                        })
                      }
                    />
                    <label
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        marginTop: '0.4rem',
                        padding: '0.5rem 0.9rem',
                        borderRadius: '10px',
                        border: '1px solid #C6972C',
                        background: '#FFFDF8',
                        color: '#5A0F24',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Upload size={14} />
                      <span>Upload Photo from Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageFile(side, e.target.files?.[0])}
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'story' && (
            <div style={stackStyle}>
              {draft.story.milestones.map((m, idx) => (
                <div key={m.id || idx} style={panelBoxStyle}>
                  <Field
                    label={`Milestone ${idx + 1} Era / Date`}
                    value={m.era}
                    onChange={(v) => {
                      const next = [...draft.story.milestones];
                      next[idx] = { ...m, era: v };
                      setDraft({ ...draft, story: { ...draft.story, milestones: next } });
                    }}
                  />
                  <Field
                    label="Title"
                    value={m.title}
                    onChange={(v) => {
                      const next = [...draft.story.milestones];
                      next[idx] = { ...m, title: v };
                      setDraft({ ...draft, story: { ...draft.story, milestones: next } });
                    }}
                  />
                  <Field
                    label="Story Description"
                    multiline
                    value={m.description}
                    onChange={(v) => {
                      const next = [...draft.story.milestones];
                      next[idx] = { ...m, description: v };
                      setDraft({ ...draft, story: { ...draft.story, milestones: next } });
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'ceremonies' && (
            <div style={stackStyle}>
              {draft.ceremonies.map((c, idx) => (
                <div key={c.id || idx} style={panelBoxStyle}>
                  <h4 style={{ margin: '0 0 0.7rem', color: '#4A091B' }}>{c.name}</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.7rem' }}>
                    <Field
                      label="Event Name"
                      value={c.name}
                      onChange={(v) => updateCeremony(draft, setDraft, idx, 'name', v)}
                    />
                    <Field
                      label="Date"
                      value={c.date}
                      onChange={(v) => updateCeremony(draft, setDraft, idx, 'date', v)}
                    />
                    <Field
                      label="Time"
                      value={c.time}
                      onChange={(v) => updateCeremony(draft, setDraft, idx, 'time', v)}
                    />
                    <Field
                      label="Venue"
                      value={c.venue}
                      onChange={(v) => updateCeremony(draft, setDraft, idx, 'venue', v)}
                    />
                  </div>
                  <Field
                    label="Description"
                    multiline
                    value={c.description}
                    onChange={(v) => updateCeremony(draft, setDraft, idx, 'description', v)}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'venue' && (
            <div style={stackStyle}>
              <Field
                label="Wedding Venue Name"
                value={draft.venue.venueName}
                onChange={(v) => setDraft({ ...draft, venue: { ...draft.venue, venueName: v } })}
              />
              <Field
                label="Full Venue Address"
                multiline
                value={draft.venue.fullAddress}
                onChange={(v) => setDraft({ ...draft, venue: { ...draft.venue, fullAddress: v } })}
              />
              <Field
                label="Landmark / Arrival Note"
                value={draft.venue.landmark || ''}
                onChange={(v) => setDraft({ ...draft, venue: { ...draft.venue, landmark: v } })}
              />
              <Field
                label="Google Maps Search Query (Enter exact place/address to activate live Map & Directions)"
                value={draft.venue.mapQuery || ''}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    venue: { ...draft.venue, mapQuery: v, isConfirmed: Boolean(v.trim()) },
                  })
                }
              />
            </div>
          )}

          {activeTab === 'families' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.2rem' }}>
              {['groomFamily', 'brideFamily'].map((fk) => {
                const fam = draft.families[fk];
                return (
                  <div key={fk} style={panelBoxStyle}>
                    <h4 style={{ margin: '0 0 0.7rem', color: '#4A091B' }}>{fam.heading}</h4>
                    <Field
                      label="Father's Name"
                      value={fam.fatherName}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          families: { ...draft.families, [fk]: { ...fam, fatherName: v } },
                        })
                      }
                    />
                    <Field
                      label="Mother's Name"
                      value={fam.motherName}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          families: { ...draft.families, [fk]: { ...fam, motherName: v } },
                        })
                      }
                    />
                    <Field
                      label="Family Members (one per line)"
                      multiline
                      value={(fam.members || []).join('\n')}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          families: {
                            ...draft.families,
                            [fk]: { ...fam, members: v.split('\n').map((s) => s.trim()).filter(Boolean) },
                          },
                        })
                      }
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div
          style={{
            flexShrink: 0,
            padding: '0.95rem 1.4rem',
            background: '#F4ECDD',
            borderTop: '1px solid rgba(212, 175, 55, 0.35)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="btn-royal-outline"
            style={{ padding: '0.62rem 1.1rem', fontSize: '0.76rem' }}
          >
            <RotateCcw size={14} />
            <span>Reset Placeholders</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-royal-gold"
            style={{ padding: '0.68rem 1.45rem', fontSize: '0.78rem' }}
          >
            {saving ? <Loader2 size={15} className="spin-icon" /> : <Save size={15} />}
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function updateCeremony(draft, setDraft, idx, field, value) {
  const next = [...draft.ceremonies];
  next[idx] = { ...next[idx], [field]: value };
  setDraft({ ...draft, ceremonies: next });
}

function toDatetimeLocal(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  } catch {
    return '';
  }
}

function Field({ label, value, onChange, multiline = false, type = 'text' }) {
  return (
    <div style={{ marginBottom: '0.75rem' }}>
      <label
        style={{
          display: 'block',
          fontSize: '0.73rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#5A0F24',
          marginBottom: '0.28rem',
        }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={studioInputStyle}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={studioInputStyle}
        />
      )}
    </div>
  );
}

const studioInputStyle = {
  width: '100%',
  padding: '0.58rem 0.78rem',
  borderRadius: '10px',
  border: '1px solid rgba(182, 138, 40, 0.45)',
  background: '#FFFFFF',
  color: '#2A1017',
  fontSize: '0.88rem',
  fontFamily: 'inherit',
};

const stackStyle = { display: 'flex', flexDirection: 'column', gap: '0.55rem' };
const panelBoxStyle = {
  padding: '1rem',
  borderRadius: '14px',
  background: '#FFFFFF',
  border: '1px solid rgba(212, 175, 55, 0.32)',
};

function alertBoxStyle(color, bg) {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.7rem 0.9rem',
    borderRadius: '10px',
    marginBottom: '0.9rem',
    background: bg,
    color,
    border: `1px solid ${color}`,
    fontSize: '0.84rem',
  };
}
