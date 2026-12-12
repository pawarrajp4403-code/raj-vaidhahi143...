import fs from 'node:fs';
import path from 'node:path';

// Ensure server/index.js exists even when files are uploaded flat to GitHub root
if (fs.existsSync('index.js')) {
  fs.mkdirSync('server', { recursive: true });
  fs.copyFileSync('index.js', path.join('server', 'index.js'));
}

// Copy decorative wedding images into dist/images/ for og:image metadata links
const imageFiles = [
  'bride-portrait.jpg',
  'gallery-haldi-mehendi.jpg',
  'gallery-mandap.jpg',
  'gallery-rituals.jpg',
  'gallery-sangeet-reception.jpg',
];

if (fs.existsSync('dist')) {
  fs.mkdirSync(path.join('dist', 'images'), { recursive: true });
  for (const img of imageFiles) {
    if (fs.existsSync(img)) {
      fs.copyFileSync(img, path.join('dist', 'images', img));
    }
  }
}
