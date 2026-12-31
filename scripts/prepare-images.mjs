// Crops clean UI out of the original Behance slides and writes web-sized WebP files.
// Run after changing anything in source-assets/:  npm run images
import sharp from 'sharp';
import { copyFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const SRC = 'source-assets/';
const OUT = 'public/work/';
const sr = 'behance/system-redesign/';
const es = 'behance/employee-sentiments/';
const rc = 'behance/recognition-cards/';
const rf = 'behance/rafiqi/';
const fz = 'behance/fitzone/';

// [source, output, [left, top, width, height] | null, max width]
const jobs = [
  [sr + 'slide-05.webp', 'bench-redesign/home-en', [111, 226, 1176, 712]],
  [sr + 'slide-03.webp', 'bench-redesign/documents-after', [112, 252, 1176, 842]],
  [sr + 'slide-06.webp', 'bench-redesign/documents-before', [106, 172, 1188, 851]],
  [sr + 'slide-04.webp', 'bench-redesign/attendance-after', [112, 184, 1176, 706]],
  [sr + 'slide-07.webp', 'bench-redesign/attendance-before', [106, 172, 1188, 713]],
  [es + 'slide-03.webp', 'employee-sentiments/summary', [106, 200, 1186, 966]],
  [es + 'slide-04.webp', 'employee-sentiments/matrix', [106, 200, 1186, 920]],
  [es + 'slide-05.webp', 'employee-sentiments/monthly', [320, 192, 362, 860]],
  [es + 'slide-05.webp', 'employee-sentiments/year', [716, 192, 362, 1172]],
  [rc + 'slide-05.webp', 'recognition-cards/filled-ar', [284, 284, 402, 574]],
  [rc + 'slide-05.webp', 'recognition-cards/filled-en', [716, 284, 402, 574]],
  [rc + 'slide-06.webp', 'recognition-cards/thinker', [18, 350, 324, 448]],
  [rc + 'slide-06.webp', 'recognition-cards/shark', [364, 350, 324, 448]],
  [rc + 'slide-06.webp', 'recognition-cards/keeper', [712, 350, 324, 448]],
  [rc + 'slide-06.webp', 'recognition-cards/reader', [1058, 350, 324, 448]],
  [rf + 'slide-06.webp', 'rafiqi/home', [104, 1312, 520, 1126]],
  [rf + 'slide-07.webp', 'rafiqi/wird', [104, 66, 520, 1126]],
  [rf + 'slide-07.webp', 'rafiqi/surahs', [772, 66, 520, 1126]],
  [rf + 'slide-09.webp', 'rafiqi/kids', [104, 1310, 520, 1126]],
  [rf + 'slide-08.webp', 'rafiqi/wudu', [772, 1292, 520, 1126]],
  [rf + 'slide-10.webp', 'rafiqi/tasbih', [104, 64, 520, 1126]],
  [rf + 'slide-04.webp', 'rafiqi/goals', [104, 1506, 520, 1126]],
  [fz + 'slide-01.webp', 'fitzone/hero', [520, 160, 870, 740]],
  [fz + 'slide-16.webp', 'fitzone/home', [400, 170, 312, 730]],
  [fz + 'slide-18.webp', 'fitzone/booking', [552, 1758, 302, 628]],
  [fz + 'slide-18.webp', 'fitzone/confirm', [980, 1758, 302, 628]],
  [fz + 'slide-18.webp', 'fitzone/stats', [124, 3268, 302, 628]],
  [fz + 'slide-18.webp', 'fitzone/chat', [980, 4022, 302, 628]],
  [fz + 'slide-18.webp', 'fitzone/rewards', [124, 4776, 302, 628]],
  [fz + 'slide-07.webp', 'fitzone/competitors', [50, 575, 1300, 900]],
  [fz + 'slide-13.webp', 'fitzone/flow', [60, 190, 1140, 1290]],
  [fz + 'slide-14.webp', 'fitzone/wireframes', [110, 960, 1190, 680]],
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`bench/screen-${n}.png`, `bench-app/screen-${n}`, null]),
  ...[1, 2, 3].map((n) => [`evo/screen-${n}.png`, `evo/screen-${n}`, null]),
  ['profile/abdelrahman-portrait.jpg', 'portrait', [620, 380, 760, 950], 640],
  ['profile/abdelrahman-portrait.jpg', 'avatar', [762, 481, 344, 344], 96],
];

await Promise.all(
  jobs.map(async ([src, out, box, maxWidth]) => {
    const file = `${OUT}${out}.webp`;
    await mkdir(dirname(file), { recursive: true });
    let image = sharp(SRC + src);
    if (out === 'employee-sentiments/summary' || out === 'employee-sentiments/matrix') {
      // The mock-up's sidebar has large rounded corners; square them so the window frame can round them.
      const corner = await sharp({ create: { width: 34, height: 60, channels: 3, background: '#015451' } }).png().toBuffer();
      image = sharp(await image.composite([{ input: corner, left: 1258, top: 200 }]).toBuffer());
    }
    if (box) image = image.extract({ left: box[0], top: box[1], width: box[2], height: box[3] });
    if (maxWidth) image = image.resize({ width: maxWidth, withoutEnlargement: true });
    const info = await image.webp({ quality: 84 }).toFile(file);
    console.log(`${out}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB`);
  }),
);

// The EVO cars are vector drawings, so they are copied as they are.
await Promise.all([1, 2, 3, 4].map((n) => copyFile(`${SRC}evo/car-${n}.svg`, `${OUT}evo/car-${n}.svg`)));

// Share images (1200x630) for LinkedIn, WhatsApp and similar previews: the project's own screens on its colour.
const share = {
  home: ['#e6ecfb', [['bench-redesign/home-en', 980, 60, 60], ['rafiqi/home', 210, 690, 200], ['evo/screen-2', 210, 930, 130]]],
  'bench-redesign': ['#cfe6df', [['bench-redesign/documents-after', 1000, 100, 70]]],
  'bench-app': ['#0b4a3e', [['bench-app/screen-5', 310, 110, 60], ['bench-app/screen-1', 310, 445, 24], ['bench-app/screen-7', 310, 780, 60]]],
  'employee-sentiments': ['#dcd9f7', [['employee-sentiments/summary', 1000, 100, 70]]],
  'recognition-cards': ['#cfe3f1', [['recognition-cards/filled-en', 350, 220, 65], ['recognition-cards/filled-ar', 350, 630, 65]]],
  fitzone: ['#5a3ee6', [['fitzone/booking', 280, 130, 90], ['fitzone/home', 280, 460, 50], ['fitzone/stats', 280, 790, 90]]],
  rafiqi: ['#f3d9b8', [['rafiqi/wird', 280, 130, 90], ['rafiqi/home', 280, 460, 50], ['rafiqi/kids', 280, 790, 90]]],
  evo: ['#bfd3fb', [['evo/screen-1', 280, 130, 90], ['evo/screen-2', 280, 460, 50], ['evo/screen-3', 280, 790, 90]]],
};

await mkdir('public/og', { recursive: true });
await Promise.all(
  Object.entries(share).map(async ([name, [background, shots]]) => {
    const layers = await Promise.all(
      shots.map(async ([file, width, left, top]) => {
        const { data, info } = await sharp(`${OUT}${file}.webp`).resize({ width }).png().toBuffer({ resolveWithObject: true });
        const height = Math.min(info.height, 630 - top);
        return { input: await sharp(data).extract({ left: 0, top: 0, width, height }).toBuffer(), left, top };
      }),
    );
    await sharp({ create: { width: 1200, height: 630, channels: 3, background } }).composite(layers).jpeg({ quality: 82 }).toFile(`public/og/${name}.jpg`);
  }),
);
