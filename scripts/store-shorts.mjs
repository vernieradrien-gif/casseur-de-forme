// Vidéos courtes verticales (MP4 1080 × 1920, avec la musique et les sons du jeu) pour TikTok, Instagram Reels et
// YouTube Shorts. Un « doigt » simulé joue par le vrai contrôle tactile : temps de réaction, gestes accélérés puis
// freinés, léger dépassement corrigé, tremblement, doigt levé puis reposé, coups encaissés.
// Usage : `npm run store:shorts` (ou `node scripts/store-shorts.mjs super-boss` pour une seule vidéo, après un build)
// (`SHORTS_LANG=en` : version anglaise, dans le sous-dossier `en`)
// (`BITRATE=4600000` : fichier plus léger, l'envoi depuis Chrome étant limité à 10 Mo)
// → store-assets/promo/courtes/<nom>.mp4. Demande Google Chrome (le Chromium de Playwright n'encode pas le MP4).
import { preview } from 'vite';
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const PORT = 4177;
const BASE = `http://localhost:${PORT}/`;
const SAVE_KEY = 'casseur-de-forme.save';
const EN = process.env.SHORTS_LANG === 'en';
const OUT = EN ? 'store-assets/promo/courtes/en' : 'store-assets/promo/courtes';
const SIZE = { width: 540, height: 960 };
const SCALE = 2;

/** `killIn` : le boss tombe au bout de tant de secondes ; `fresh` : partie de débutant ; `|` = retour à la ligne. */
const VIDEOS = {
  'un-doigt': [
    { level: 57, cannon: 'twin', phase: 'waves', seconds: 7, text: 'Ce jeu se joue|avec UN doigt', en: 'You only need|ONE finger' },
    { level: 57, cannon: 'twin', phase: 'boss', seconds: 9, killIn: 7.2, text: 'Et là…|le boss arrive', en: 'Then the boss|shows up' },
  ],
  'niveau-1-vs-150': [
    { level: 1, cannon: 'classic', phase: 'waves', seconds: 6, fresh: true, text: 'Niveau 1', en: 'Level 1' },
    { level: 150, cannon: 'plasma', phase: 'boss', seconds: 11, killIn: 9, text: 'Niveau 150', en: 'Level 150' },
  ],
  'super-boss': [
    { level: 190, cannon: 'storm', phase: 'boss', seconds: 14, killIn: 12, text: 'Tu tiens combien|de temps ?', en: 'How long|can you last?' },
  ],
};

/** Exécuté dans la page : le joueur au doigt. */
function installPlayer(world) {
  const g = window.__game;
  const canvas = document.querySelector('canvas');
  canvas.setPointerCapture = () => {}; // refusé par le navigateur pour un doigt simulé
  const rand = (a, b) => a + Math.random() * (b - a);
  const P = (window.__player = { on: false });
  const HOME = world.cannonY - 0.03;
  let finger = null; // { x, y } en pixels
  let anchor = null; // doigt et canon au moment où le doigt se pose
  let pxPerUnit = 0;
  let move = null; // geste en cours
  let next = 0; // prochaine décision
  let liftAt = 0;
  let busy = false;
  let pos = { x: 0, y: HOME };
  let homeY = HOME;

  const send = (type, x, y) =>
    canvas.dispatchEvent(new PointerEvent(type, { pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true, clientX: x, clientY: y, pressure: 0.5 }));

  function press() {
    const c = g.state.run.cannon;
    finger = { x: innerWidth * rand(0.38, 0.62), y: innerHeight * rand(0.66, 0.74) };
    send('pointerdown', finger.x, finger.y);
    anchor = { fx: finger.x, fy: finger.y, cx: c.x, cy: c.y };
    pos = { x: c.x, y: c.y };
    move = null;
    if (!pxPerUnit) {
      // Échelle écran / monde, mesurée une fois par un petit glissement.
      const dir = c.x > 0 ? -1 : 1;
      send('pointermove', finger.x + dir * 10, finger.y);
      pxPerUnit = 10 / Math.max(1e-4, Math.abs(g.state.input.moveX - c.x));
      send('pointermove', finger.x, finger.y);
    }
    liftAt = performance.now() + rand(4500, 9000);
  }
  function lift() {
    if (finger) send('pointerup', finger.x, finger.y);
    finger = null;
  }
  function follow() {
    if (!finger) return;
    finger.x = anchor.fx + (pos.x - anchor.cx) * pxPerUnit;
    finger.y = anchor.fy + (pos.y - anchor.cy) * pxPerUnit;
    send('pointermove', finger.x, finger.y);
  }

  function danger(x, y) {
    const run = g.state.run;
    let d = 0;
    const see = (ox, oy, vx, vy, r) => {
      const t = (y - oy) / Math.max(0.05, vy);
      if (t < -0.05 || t > 0.95) return;
      if (Math.abs(ox + vx * t - x) < r + 0.075) d += 1.1 - t;
    };
    for (const e of run.enemies) if (e.hp > 0 && e.damage > 0) see(e.x, e.y, e.vx, e.vy, e.radius);
    for (const b of run.bullets) if (b.damage > 0 && b.vy > 0) see(b.x, b.y, b.vx, b.vy, b.radius);
    for (const h of run.hazards) {
      if (h.kind === 'rock') see(h.x, h.y, h.vx, h.vy, h.r);
      else if (h.r && Math.abs(h.x - x) < h.r + 0.08) d += 1;
    }
    return d;
  }

  function decide(now) {
    const run = g.state.run;
    const threat = danger(pos.x, pos.y);
    let goal = pos.x;
    let aim = null;
    let low = -9;
    for (const e of run.enemies) if (e.hp > 0 && e.y > 0.05 && e.y < pos.y - 0.2 && e.y > low) { low = e.y; aim = e.x + e.vx * 0.25; }
    const boss = run.bosses.find((b) => b.hp > 0);
    if (run.phase === 'boss' && boss && (aim === null || P.finish || Math.random() < 0.6)) aim = boss.x + boss.vx * 0.3;
    let best = -1e9;
    for (let x = world.cannonMinX; x <= world.cannonMaxX; x += 0.03) {
      const s = -danger(x, pos.y) * 5 - Math.abs(x - pos.x) * 0.9 - (aim === null ? 0 : Math.abs(x - aim) * 1.8);
      if (s > best) { best = s; goal = x; }
    }
    if (Math.random() < 0.25) homeY = HOME - rand(0, run.phase === 'boss' ? 0.1 : 0.16);
    goal += rand(-0.03, 0.03);
    const dx = goal - pos.x;
    const y = threat > 0.4 ? Math.min(HOME, pos.y + rand(0.02, 0.07)) : homeY + rand(-0.015, 0.015);
    // Un joueur ne corrige pas les petits écarts.
    if (Math.abs(dx) < 0.045 && threat < 0.4) {
      next = now + rand(90, 260);
      return;
    }
    const hurry = threat > 0.4 ? 0.72 : 1;
    const over = Math.abs(dx) > 0.16 && Math.random() < 0.55 ? 1 + rand(0.05, 0.14) : 1;
    const to = Math.max(world.cannonMinX, Math.min(world.cannonMaxX, pos.x + dx * over));
    move = { x0: pos.x, y0: pos.y, x1: to, y1: y, bow: rand(-0.02, 0.02), t0: now, dur: (170 + 420 * Math.sqrt(Math.abs(dx))) * hurry * rand(0.9, 1.2), fix: over > 1 ? goal : null };
  }

  /** Un pouce qui quitte l'écran pour toucher un bouton, puis revient. */
  async function tap(btn) {
    busy = true;
    lift();
    await new Promise((r) => setTimeout(r, rand(170, 260)));
    btn.click();
    await new Promise((r) => setTimeout(r, rand(190, 300)));
    if (P.on) press();
    busy = false;
  }

  let abilityAt = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const run = g.state.run;
    if (!P.on) { if (finger) lift(); return; }
    // Une vidéo ne s'arrête pas sur une défaite : les coups se voient, le canon ne tombe jamais tout à fait.
    run.cannon.hp = Math.max(run.cannon.hp, run.cannon.maxHp * 0.22);
    if (busy) return;
    if (!finger) { press(); next = now + rand(120, 300); return; }
    if (move) {
      const k = Math.min(1, (now - move.t0) / move.dur);
      const s = k * k * k * (10 + k * (6 * k - 15));
      pos.x = move.x0 + (move.x1 - move.x0) * s;
      pos.y = move.y0 + (move.y1 - move.y0) * s + move.bow * Math.sin(Math.PI * k);
      if (k >= 1) {
        if (move.fix !== null) move = { x0: pos.x, y0: pos.y, x1: move.fix, y1: pos.y, bow: 0, t0: now + rand(20, 70), dur: rand(120, 190), fix: null };
        else { move = null; next = now + (run.phase === 'boss' ? rand(130, 330) : rand(150, 420)); }
      }
      if (move && now < move.t0) { pos.x = move.x0; pos.y = move.y0; }
    } else if (now >= next) {
      if (now > liftAt && danger(pos.x, pos.y) < 0.2) {
        lift();
        busy = true;
        setTimeout(() => { busy = false; }, rand(110, 240));
        return;
      }
      const ready = [...document.querySelectorAll('.ability-btn.ready')].filter((b) => !b.disabled && b.offsetParent);
      if (ready.length && now > abilityAt && (run.phase === 'boss' || run.enemies.length > 4)) {
        abilityAt = now + rand(2200, 4500);
        void tap(ready[Math.floor(Math.random() * ready.length)]);
        return;
      }
      decide(now);
    }
    // Léger tremblement du pouce.
    const keep = { ...pos };
    pos.x += 0.0022 * Math.sin(now / 83) + 0.0016 * Math.sin(now / 37 + 1);
    pos.y += 0.002 * Math.sin(now / 97 + 2);
    follow();
    pos = keep;
    if (P.trace) P.trace.push([Math.round(now), +run.cannon.x.toFixed(3), +run.cannon.y.toFixed(3), +(run.cannon.hp / run.cannon.maxHp).toFixed(2)]);
  }
  P.release = lift;
  requestAnimationFrame(frame);
}

const CSS = `
  .toasts, .control-hint { display: none !important; }
  #short-caption { position: fixed; left: 6vw; right: 14vw; top: 40%; z-index: 99998; text-align: center; pointer-events: none;
    font: 900 10vw/1.1 system-ui, 'Segoe UI', Roboto, sans-serif; color: #fff; text-shadow: 0 0 12px #000, 0 2px 6px #000, 0 0 26px #3ee6ff99;
    transition: opacity .3s; }
  #short-caption span { display: block; color: #ff8be0; }
  #short-caption.off { opacity: 0; }
  #short-end { position: fixed; inset: 0; z-index: 99999; display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 5vw; background: radial-gradient(circle at 50% 40%, #2a1660, #07060f 70%); font-family: system-ui, 'Segoe UI', Roboto, sans-serif; color: #fff; }
  #short-end .icon { width: 34vw; height: 34vw; border-radius: 8vw; overflow: hidden; }
  #short-end .icon svg { width: 100%; height: 100%; display: block; }
  #short-end h1 { margin: 0; font-size: 13vw; font-weight: 900; line-height: .95; text-align: center; }
  #short-end h1 span { display: block; color: #ff6bd6; }
  #short-end p { margin: 0; font-size: 5.4vw; font-weight: 800; color: #bfefff; }`;

async function film(browser, name, scenes, world) {
  const context = await browser.newContext({ viewport: null, locale: EN ? 'en' : 'fr' });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.error('page :', e.message));
  // Fenêtre ajustée pour que la page fasse exactement 540 × 960 (1080 × 1920 pixels réels).
  const cdp = await context.newCDPSession(page);
  const { windowId, bounds } = await cdp.send('Browser.getWindowForTarget');
  const inner = await page.evaluate(() => ({ w: innerWidth, h: innerHeight }));
  await cdp.send('Browser.setWindowBounds', { windowId, bounds: { width: bounds.width + SIZE.width - inner.w, height: bounds.height + SIZE.height - inner.h } });
  await page.goto(`${BASE}?reset`);
  await page.waitForFunction(() => window.__game?.screen() === 'menu');
  // Sauvegarde avancée, relue au rechargement.
  await page.evaluate(({ level, lang }) => {
    const g = window.__game;
    const m = g.state.meta;
    m.bestLevel = 230;
    m.highestCleared = 229;
    m.diamonds = 48200;
    m.gems = 133;
    for (const k of Object.keys(m.workshop)) m.workshop[k] = k === 'repair' ? 6 : k === 'offline' ? 4 : 20;
    for (const k of Object.keys(m.abilities)) m.abilities[k] = 3;
    for (const k of Object.keys(m.weapons)) m.weapons[k] = 18;
    m.equipped = ['orbs', 'lightning', 'drones', 'nova'];
    for (const k of Object.keys(m.cannons)) m.cannons[k] = true;
    g.state.run.level = level;
    g.state.run.startLevel = level;
    g.state.run.kills = 1; // sinon une partie au niveau 1 n’est pas reprise au chargement
    const s = g.settings();
    s.language = lang;
    s.music = 0.75;
    s.sfx = 0.5;
  }, { level: scenes[0].level, lang: EN ? 'en' : 'fr' });
  const save = await (async () => {
    await page.goto(`${BASE}`);
    await page.waitForFunction(() => window.__game?.screen() === 'menu');
    return page.evaluate((key) => localStorage.getItem(key), SAVE_KEY);
  })();
  if (!save) throw new Error('sauvegarde introuvable');
  await page.addStyleTag({ content: CSS });
  await page.click('.menu-btn.primary');
  await page.waitForFunction(() => window.__game.mode() === 'game');
  await page.evaluate(installPlayer, world);

  await page.evaluate(() => {
    window.__short = { protect: true, killAt: 0, killFrom: 0 };
    const S = window.__short;
    const tick = () => {
      requestAnimationFrame(tick);
      const run = window.__game.state.run;
      for (const b of run.bosses) {
        if (S.killAt) {
          // Le boss perd sa vie régulièrement et tombe à l'instant prévu.
          const left = Math.max(0, (S.killAt - performance.now()) / (S.killAt - S.killFrom));
          b.hp = left > 0 ? Math.max(1, Math.min(b.hp, b.maxHp * left), b.maxHp * left * 0.92) : Math.min(b.hp, 1);
          // Ses blocs deviennent fragiles un par un : les tirs les cassent au fil du combat.
          const n = b.parts?.length ?? 0;
          for (let i = 0; i < n; i++) if (1 - left > (i + 1) / (n + 1)) b.parts[i].hp = Math.min(b.parts[i].hp, 1);
          window.__player.finish = left < 0.12;
        } else if (S.protect) b.hp = Math.max(b.hp, b.maxHp * 0.85);
      }
    };
    tick();
  });

  async function reach(scene) {
    const phase = (p) => page.waitForFunction((p) => window.__game.state.run.phase === p, p, { timeout: 60_000 });
    const skipWaves = () => page.evaluate(() => {
      const run = window.__game.state.run;
      run.waves.index = Math.max(0, run.waves.total - 1);
      run.waves.queue = [];
      run.waves.time = 99;
      for (const e of run.enemies) if (e.wave >= 0) e.hp = -1;
    });
    const setup = () => page.evaluate(({ level, cannon, fresh }) => {
      const g = window.__game;
      const run = g.state.run;
      const m = g.state.meta;
      if (fresh) {
        for (const k of Object.keys(m.workshop)) m.workshop[k] = 0;
        m.equipped = [];
      } else {
        for (const k of Object.keys(m.workshop)) m.workshop[k] = k === 'repair' ? 6 : k === 'offline' ? 4 : 20;
        m.equipped = ['orbs', 'lightning', 'drones', 'nova'];
      }
      for (const k of Object.keys(run.upgrades)) run.upgrades[k] = fresh ? 0 : Math.round(level * 0.6);
      // Blindage plus haut que le reste : à ce niveau, un seul tir de boss suffirait à détruire le canon.
      if (!fresh) run.upgrades.maxHp += 14;
      run.coins = fresh ? 0 : run.coins;
      g.selectCannon(cannon);
      g.refreshMaxHp();
      run.cannon.hp = run.cannon.maxHp * (fresh ? 1 : 0.86);
    }, scene);
    await setup();
    await page.evaluate(() => { Object.assign(window.__short, { protect: true, killAt: 0 }); window.__player.finish = false; });
    const level = await page.evaluate(() => window.__game.state.run.level);
    if (level !== scene.level) {
      if ((await page.evaluate(() => window.__game.state.run.phase)) === 'waves') { await skipWaves(); await phase('boss'); }
      await page.evaluate((level) => {
        window.__game.state.run.level = level - 1;
        window.__short.protect = false;
        for (const b of window.__game.state.run.bosses) b.hp = Math.min(b.hp, 1);
      }, scene.level);
      await page.waitForFunction((l) => window.__game.state.run.level === l, scene.level, { timeout: 60_000 });
      await page.evaluate(() => (window.__short.protect = true));
    }
    if (scene.phase === 'boss') { await phase('waves'); await skipWaves(); }
    await phase(scene.phase);
    await setup();
    await page.waitForTimeout(scene.phase === 'boss' ? 700 : 2600);
  }

  const caption = (text) => page.evaluate((text) => {
    let el = document.getElementById('short-caption');
    if (!el) { el = document.createElement('div'); el.id = 'short-caption'; document.body.appendChild(el); }
    el.classList.toggle('off', !text);
    if (!text) return;
    const [a, b] = text.split('|');
    el.textContent = a;
    if (b) { const s = document.createElement('span'); s.textContent = b; el.appendChild(s); }
  }, text);

  // Enregistrement de l'onglet (image + son), en pause pendant la préparation des scènes.
  const play = (on) => page.evaluate((on) => (window.__player.on = on), on);
  await play(true);
  await reach(scenes[0]);
  await caption(EN ? scenes[0].en : scenes[0].text);
  const info = await page.evaluate(async ({ w, h, bitrate }) => {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { width: { ideal: w }, height: { ideal: h }, frameRate: { ideal: 60 } },
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, suppressLocalAudioPlayback: true }, preferCurrentTab: true, selfBrowserSurface: 'include',
    });
    // Volume remonté au niveau habituel des réseaux, avec un limiteur contre la saturation.
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = 5;
    const limiter = ctx.createDynamicsCompressor();
    Object.assign(limiter.threshold, { value: -8 });
    Object.assign(limiter.ratio, { value: 20 });
    Object.assign(limiter.attack, { value: 0.002 });
    const out = ctx.createMediaStreamDestination();
    ctx.createMediaStreamSource(new MediaStream(stream.getAudioTracks())).connect(gain).connect(limiter).connect(out);
    const mix = new MediaStream([...stream.getVideoTracks(), ...out.stream.getAudioTracks()]);
    // Les premières images de la capture arrivent en retard : on attend qu'elles défilent.
    const probe = document.createElement('video');
    probe.muted = true;
    probe.srcObject = stream;
    await probe.play();
    for (let n = 0; n < 90; n++) await new Promise((ok) => probe.requestVideoFrameCallback(ok));
    probe.srcObject = null;
    const type = ['video/mp4;codecs=avc1.64002A,mp4a.40.2', 'video/mp4;codecs=avc1.4D402A,mp4a.40.2', 'video/mp4'].find((t) => MediaRecorder.isTypeSupported(t));
    const rec = new MediaRecorder(mix, { mimeType: type, videoBitsPerSecond: bitrate, audioBitsPerSecond: 192_000 });
    window.__rec = { rec, chunks: [] };
    rec.ondataavailable = (e) => window.__rec.chunks.push(e.data);
    const v = stream.getVideoTracks()[0].getSettings();
    window.__player.trace = [];
    rec.start(1000);
    // L'encodeur met plus d'une seconde à démarrer : quelques images suffisent à le lancer, puis pause.
    await new Promise((ok) => setTimeout(ok, 80));
    rec.pause();
    await new Promise((ok) => setTimeout(ok, 2000));
    return { type, page: [innerWidth, innerHeight, devicePixelRatio], w: v.width, h: v.height, fps: v.frameRate, audio: stream.getAudioTracks().length };
  }, { w: SIZE.width * SCALE, h: SIZE.height * SCALE, bitrate: Number(process.env.BITRATE) || 12_000_000 });

  const frames = [];
  for (const [i, scene] of scenes.entries()) {
    if (i > 0) {
      await page.evaluate(() => window.__rec.rec.pause());
      await reach(scene);
    }
    await caption(EN ? scene.en : scene.text);
    await page.evaluate(() => window.__rec.rec.resume());
    if (scene.killIn) await page.evaluate((s) => Object.assign(window.__short, { killFrom: performance.now(), killAt: performance.now() + s * 1000 }), scene.killIn);
    await page.evaluate(() => window.__game.resetPerf());
    const t0 = Date.now();
    await page.waitForTimeout(3000);
    await caption(null);
    const rest = scene.seconds * 1000 - 3000;
    if (scene.killIn) {
      // Le boss peut tomber un peu avant l'heure : on coupe après son explosion, sans laisser l'écran vide.
      const fell = page.waitForFunction((l) => window.__game.state.run.level > l || window.__game.state.run.phase === 'levelClear', scene.level, { timeout: rest + 5000 })
        .then(() => page.waitForTimeout(1500), () => {});
      await Promise.race([fell, page.waitForTimeout(rest)]);
    } else await page.waitForTimeout(rest);
    const perf = await page.evaluate(() => window.__game.perf());
    frames.push(Math.round((perf.frames * 1000) / (Date.now() - t0)));
  }
  const result = await page.evaluate(() => { const run = window.__game.state.run; return { phase: run.phase, level: run.level, lost: window.__game.screen() }; });
  const last = scenes[scenes.length - 1];
  const bossDown = !last.killIn || result.level > last.level || (await page.evaluate(() => window.__game.state.run.bosses.every((b) => b.hp <= 0)));
  if (result.lost || result.phase === 'gameOver' || result.phase === 'dying' || !bossDown) throw new Error(`${name} : prise ratée ${JSON.stringify({ ...result, bossDown })}`);
  await page.evaluate(({ icon, tagline }) => {
    window.__player.on = false;
    const el = document.createElement('div');
    el.id = 'short-end';
    el.innerHTML = `<div class="icon">${icon}</div><h1>PRISMA<span>BLAST</span></h1><p>${tagline}</p>`;
    document.body.appendChild(el);
  }, { icon: readFileSync('public/icon.svg', 'utf8'), tagline: EN ? 'Free on Google Play' : 'Gratuit sur Google Play' });
  await page.waitForTimeout(1800);
  const { b64, trace } = await page.evaluate(async () => {
    const { rec, chunks } = window.__rec;
    await new Promise((r) => { rec.onstop = r; rec.stop(); });
    const bytes = new Uint8Array(await new Blob(chunks).arrayBuffer());
    let s = '';
    for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return { b64: btoa(s), trace: window.__player.trace };
  });
  writeFileSync(`${OUT}/${name}.mp4`, Buffer.from(b64, 'base64'));
  if (process.env.TRACE) writeFileSync(`${process.env.TRACE}/${name}.json`, JSON.stringify(trace));
  console.log(`${OUT}/${name}.mp4`, JSON.stringify(info), `images/s du jeu : ${frames.join(', ')}`);
  await context.close();
}

mkdirSync(OUT, { recursive: true });
const { world } = JSON.parse(readFileSync('src/config/balance.json', 'utf8'));
const wanted = process.argv.slice(2);
const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'silent' });
const browser = await chromium.launch({
  channel: 'chrome', headless: !process.env.VISIBLE,
  args: [`--window-size=${SIZE.width},${SIZE.height}`, `--force-device-scale-factor=${SCALE}`, '--auto-accept-this-tab-capture', '--autoplay-policy=no-user-gesture-required', '--use-angle=d3d11', '--enable-gpu'],
  ignoreDefaultArgs: ['--mute-audio'],
});
try {
  for (const [name, scenes] of Object.entries(VIDEOS)) if (!wanted.length || wanted.includes(name)) await film(browser, name, scenes, world);
} finally {
  await browser.close();
  server.httpServer.close();
}
