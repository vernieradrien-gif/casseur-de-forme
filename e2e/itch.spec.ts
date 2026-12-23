import { devices, expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** Variante itch.io (`npm run build:itch`), jouée surtout à la souris sur ordinateur, dans un cadre de 450 × 800. */
test.use({ ...devices['Desktop Chrome'], viewport: { width: 450, height: 800 }, locale: 'en-US', baseURL: 'http://localhost:4174/' });

interface Debug {
  state: { run: { cannon: { x: number; y: number; hp: number; invulnerable: number }; bullets: object[] } };
  screen(): string | null;
}

function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

test('itch.io : aucune pub, lien Google Play, souris, clavier, défaite', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('./?reset');
  const play = page.locator('.screen.visible').getByRole('link', { name: /Get it on Google Play/ });
  await expect(play).toBeVisible();
  await expect(play).toHaveAttribute('href', /io\.github\.vernieradrien\.prismablast/);
  await expect(play).toHaveAttribute('target', '_blank');
  await expect(page.getByText(/\(ad\)/i).locator('visible=true')).toHaveCount(0);
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'test-results/screens/itch-1-menu.png' });

  await page.getByRole('button', { name: /^Play/ }).click();
  await expect(page.getByText('Click and drag (or use the arrow keys) to move the cannon')).toBeVisible();
  await page.screenshot({ path: 'test-results/screens/itch-2-partie.png' });
  const x = () => page.evaluate(() => (window as unknown as { __game: Debug }).__game.state.run.cannon.x);
  const x0 = await x();
  await page.mouse.move(225, 500);
  await page.mouse.down();
  await page.mouse.move(330, 480, { steps: 8 });
  await page.waitForTimeout(400);
  const x1 = await x();
  await page.mouse.up();
  expect(x1).toBeGreaterThan(x0 + 0.05);
  // La flèche déplace le canon et ne fait pas défiler la page qui contient le jeu.
  await page.evaluate(() => {
    window.addEventListener('keydown', (e) => setTimeout(() => (document.body.dataset.prevented = String(e.defaultPrevented))), { once: true });
  });
  await page.keyboard.down('ArrowLeft');
  await page.waitForTimeout(400);
  await page.keyboard.up('ArrowLeft');
  await expect(page.locator('body')).toHaveAttribute('data-prevented', 'true');
  expect(await x()).toBeLessThan(x1);

  await page.evaluate(() => {
    const g = (window as unknown as { __game: Debug }).__game;
    const c = g.state.run.cannon;
    c.hp = 0.001;
    c.invulnerable = 0;
    g.state.run.bullets.push({ x: c.x, y: c.y, vx: 0, vy: 0, damage: 1, radius: 0.03 });
  });
  await page.waitForFunction(() => (window as unknown as { __game: Debug }).__game.screen() === 'gameOver', null, { timeout: 15_000 });
  await page.waitForTimeout(400);
  await expect(page.getByText(/\(ad\)/i).locator('visible=true')).toHaveCount(0);
  await expect(play).toBeVisible();
  await page.screenshot({ path: 'test-results/screens/itch-3-defaite.png' });
  await page.getByRole('button', { name: 'Play again' }).click();
  await expect(page.locator('.control-hint, .panel').first()).toBeAttached();
  expect(errors).toEqual([]);
});

test('itch.io : le jeu démarre même si le navigateur bloque le stockage du cadre', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Access is denied for this document.', 'SecurityError');
      },
    });
  });
  await page.goto('./');
  await page.getByRole('button', { name: /^Play/ }).click();
  await page.waitForTimeout(1000);
  expect(errors).toEqual([]);
});
