// Image de couverture de la page itch.io (630 × 500, proportion 315:250 conseillée par itch.io).
// Usage : `npm run store:itch` → store-assets/itch/couverture.png (les captures viennent de store-assets/en).
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';

const shot = (name) => `data:image/png;base64,${readFileSync(`store-assets/en/${name}.png`).toString('base64')}`;
const html = `<style>
  body { margin: 0; width: 630px; height: 500px; overflow: hidden; position: relative; color: #fff; text-align: center;
    background: radial-gradient(circle at 50% 35%, #2a1660, #07060f 75%); font-family: system-ui, 'Segoe UI', sans-serif; }
  img { position: absolute; width: 235px; border-radius: 20px; border: 2px solid #3ee6ff88; box-shadow: 0 0 40px #3ee6ff55; }
  .fade { position: absolute; inset: 0; background: linear-gradient(#07060f00 45%, #07060fee 78%); }
  h1 { position: absolute; left: 0; right: 0; bottom: 62px; margin: 0; font-size: 76px; font-weight: 900; line-height: 1;
    text-shadow: 0 0 20px #3ee6ffcc, 0 4px 12px #000; white-space: nowrap; }
  h1 span { color: #ff6bd6; text-shadow: 0 0 20px #ff6bd6cc, 0 4px 12px #000; }
  p { position: absolute; left: 0; right: 0; bottom: 24px; margin: 0; font-size: 25px; font-weight: 700; color: #bfefff; }
</style>
<img src="${shot('1-titan')}" style="left:24px;top:36px;transform:rotate(-7deg)">
<img src="${shot('3-super-boss')}" style="right:24px;top:36px;transform:rotate(7deg)">
<img src="${shot('2-vagues')}" style="left:196px;top:14px">
<div class="fade"></div><h1>PRISMA <span>BLAST</span></h1><p>One-finger neon arcade shooter</p>`;
mkdirSync('store-assets/itch', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 630, height: 500 } });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: 'store-assets/itch/couverture.png' });
await browser.close();
console.log('store-assets/itch/couverture.png');
