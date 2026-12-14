// Offline asset generation only. Run with Node 22+ and sharp 0.35.6.
// Original files stay available for full-size views and non-srcset clients.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const images = path.resolve(__dirname, '../public/assets/images');
const out = path.join(images, 'course/responsive');

async function variants(source, widths, quality) {
  const file = path.join(images, source);
  const { name } = path.parse(file);
  for (const width of widths) {
    const result = await sharp(file)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6, smartSubsample: true })
      .toFile(path.join(out, name + '-' + width + '.webp'));
    if (result.width !== width) throw new Error('Invalid width for ' + source);
  }
}

async function generate() {
  await fs.mkdir(out, { recursive: true });
  await variants('course/igor-at-laptop-retouched.jpg', [640, 960, 1280], 82);
  await variants('fajl-38.jpg', [480, 720, 1000], 83);
  for (const lang of ['uk', 'ru', 'en']) {
    const slug = lang === 'uk' ? 'uk-pair' : lang;
    await variants('course/breakout-retest-' + slug + '.webp', [640, 960, 1440], 90);
    await variants('course/guide-training-chart-' + lang + '.png', [640, 960], 90);
    for (const id of ['tmiHem6NOZs', 'fcRKxFr-EW4', 'ZKM7erNi_xA', 'hch9D_3hVrg']) {
      const first = id === 'tmiHem6NOZs';
      const suffix = lang === 'ru'
        ? (first ? '.jpg' : '-hd.jpg')
        : '-' + lang + (first ? '-v2.webp' : '.webp');
      await variants('course/video-' + id + suffix, lang === 'ru' ? [672, 960, 1280] : [672, 960], 82);
    }
  }
}

generate().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
