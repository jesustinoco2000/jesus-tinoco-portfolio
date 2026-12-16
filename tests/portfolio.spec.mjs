/** Interaction and accessibility regressions for the multilingual landing. */
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const languages = ['es', 'en', 'de'];

for (const language of languages) {
  for (const width of [360, 390, 768, 1440]) {
    test(`${language}: readable layout at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const failures = [];
      page.on('pageerror', (error) => failures.push(error.message));
      page.on('response', (response) => {
        if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1:8080'))
          failures.push(`${response.status()} ${response.url()}`);
      });
      await page.goto(`/${language}/`);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('main')).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
      // Exercise progressive content below the fold as well as the first screen.
      await page.locator('footer').scrollIntoViewIfNeeded();
      await expect(page.locator('footer')).toBeVisible();
      expect(failures).toEqual([]);
    });
  }

  test(`${language}: WCAG A/AA automated scan`, async ({ page }) => {
    await page.goto(`/${language}/`);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(scan.violations, JSON.stringify(scan.violations, null, 2)).toEqual([]);
  });
}

test('core content and contacts remain available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  for (const language of languages) {
    await page.goto(`http://127.0.0.1:8080/${language}/`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
    expect(await page.locator('main').innerText()).toContain('Terraform');
  }
  await context.close();
});

test('keyboard skip link reaches the main content', async ({ page }) => {
  await page.goto('/es/');
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toHaveAttribute('href', '#main');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await page.keyboard.press('Tab');
  expect(await page.locator(':focus').evaluate((element) => Boolean(element.closest('main')))).toBe(
    true,
  );
});

test('language links navigate to real translated documents', async ({ page }) => {
  await page.goto('/es/#projects');
  for (const language of ['en', 'de', 'es']) {
    await page.locator(`a[hreflang="${language}"], a[lang="${language}"]`).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page).toHaveURL(new RegExp(`/${language}/#projects$`));
  }
});

test('reduced motion stops decorative animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es/');
  await expect(page.locator('h1')).toBeVisible();
  const active = await page.evaluate(
    () =>
      document.getAnimations().filter((animation) => {
        const timing = animation.effect?.getComputedTiming();
        return (
          animation.playState === 'running' &&
          (timing?.duration === Infinity || timing?.duration > 100)
        );
      }).length,
  );
  expect(active).toBe(0);
});

test('capture desktop and mobile evidence', async ({ page }) => {
  await mkdir('artifacts', { recursive: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [label, width, height] of [
    ['desktop', 1440, 1000],
    ['mobile', 390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto('/es/');
    await page.screenshot({ path: `artifacts/${label}.png`, fullPage: true });
    if (label === 'desktop') {
      await page.screenshot({ path: 'artifacts/hero-desktop.png', fullPage: false });
    }
  }
});
