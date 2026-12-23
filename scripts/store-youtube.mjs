// Bannière de la chaîne YouTube (2048 × 1152). Seule la zone centrale de 1235 × 338 est visible sur tous les écrans :
// le titre y tient en entier, les captures du jeu décorent le reste (téléviseur, ordinateur).
// Usage : `node scripts/store-youtube.mjs` → store-assets/promo/banniere-youtube.png.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const shot = (name) => `data:image/png;base64,${readFileSync(`store-assets/fr/${name}.png`).toString('base64')}`;
const icon = readFileSync('public/icon.svg', 'utf8');
const phones = [['1-titan', 60, -8], ['2-vagues', 1590, 8]]
  .map(([n, x, r]) => `<img src="${shot(n)}" style="left:${x}px;transform:rotate(${r}deg)">`).join('');
const html = `<style>
  body { margin: 0; width: 2048px; height: 1152px; overflow: hidden; position: relative; color: #fff;
    background: radial-gradient(circle at 50% 50%, #2a1660, #07060f 68%); font-family: system-ui, 'Segoe UI', sans-serif; }
  img { position: absolute; top: 200px; width: 400px; border-radius: 34px; border: 3px solid #3ee6ff88; box-shadow: 0 0 60px #3ee6ff44; }
  .safe { position: absolute; left: 406px; top: 407px; width: 1235px; height: 338px; display: flex; align-items: center; justify-content: center; gap: 48px; }
  .icon { width: 230px; height: 230px; border-radius: 52px; overflow: hidden; box-shadow: 0 0 50px #3ee6ff66; flex: none; }
  .icon svg { width: 100%; height: 100%; display: block; }
  h1 { margin: 0; font-size: 104px; font-weight: 900; line-height: 1; text-shadow: 0 0 24px #3ee6ffaa; white-space: nowrap; }
  h1 span { color: #ff6bd6; text-shadow: 0 0 24px #ff6bd6aa; }
  p { margin: 18px 0 0; font-size: 40px; font-weight: 700; color: #bfefff; }
</style>${phones}<div class="safe"><div class="icon">${icon}</div><div><h1>PRISMA <span>BLAST</span></h1><p>Tir arcade néon · Gratuit sur Google Play</p></div></div>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2048, height: 1152 } });
await page.setContent(html, { waitUntil: 'load' });
const box = await page.evaluate(() => { const r = [...document.querySelectorAll('.icon, h1, p')].map((e) => e.getBoundingClientRect()); return [Math.min(...r.map((b) => b.left)), Math.max(...r.map((b) => b.right))]; });
if (box[0] < 406 || box[1] > 1641) throw new Error(`texte hors de la zone visible : ${box}`);
await page.screenshot({ path: 'store-assets/promo/banniere-youtube.png' });
await browser.close();
console.log('store-assets/promo/banniere-youtube.png', box);
