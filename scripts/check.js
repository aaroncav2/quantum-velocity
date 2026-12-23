const fs = require('fs');
const path = require('path');

const requiredFiles = [
  'www/index.html',
  'package.json',
  'capacitor.config.json',
  'play/assets/icon-512.png',
  'play/assets/feature-graphic-1024x500.png',
  'play/assets/screenshot-1-slipstream.png',
  'play/assets/screenshot-2-turret.png',
  'play/assets/screenshot-3-warps.png',
  'play/assets/screenshot-4-realms.png',
  'play/assets/screenshot-5-menu.png'
];

let failed = false;
for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(process.cwd(), file))) {
    console.error('MISSING:', file);
    failed = true;
  }
}

const html = fs.readFileSync('www/index.html', 'utf8');
if (html.includes('REPLACE_WITH_ADMOB')) {
  console.error('ERROR: Unreplaced AdMob placeholder in www/index.html');
  failed = true;
}
if (!html.includes('ca-app-pub-3803404376404349~1056260788') || !html.includes('ca-app-pub-3803404376404349/2784275425')) {
  console.error('ERROR: Expected AdMob IDs not found in www/index.html');
  failed = true;
}

// Verify all PNGs are 32-bit RGBA (color_type === 6)
for (const file of requiredFiles.filter(f => f.endsWith('.png'))) {
  const buf = fs.readFileSync(file);
  const colorType = buf[25];
  if (colorType !== 6) {
    console.error(`ERROR: ${file} has PNG colorType=${colorType} (expected 6 = RGBA)`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}
console.log('All release preflight checks passed.');
