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

  test(`${language}: hobbies and four confirmed study goals are discoverable`, async ({ page }) => {
    await page.goto(`/${language}/`);
    const hobbies = page.locator('#hobbies');
    const goals = page.locator('#goals');
    await expect(hobbies).toBeVisible();
    await expect(goals).toBeVisible();
    await expect(hobbies.getByRole('heading').first()).not.toBeEmpty();
    await expect(goals.getByRole('heading').first()).not.toBeEmpty();
    await expect(page.locator('a[href="#hobbies"]').first()).toBeVisible();
    await expect(page.locator('a[href="#goals"]').first()).toBeVisible();
    await expect(goals.getByRole('progressbar')).toHaveCount(4);
    expect(
      await goals
        .getByRole('progressbar')
        .evaluateAll((bars) => bars.map((bar) => bar.getAttribute('aria-valuenow'))),
    ).toEqual(['60', '40', '70', '20']);
    for (const label of ['A2', 'AB-620', 'Terraform', 'CLF-C02'])
      await expect(goals).toContainText(label);
    await expect(goals).not.toContainText('AZ-104');
    // A study target is not a claim that the owner already holds that CEFR level.
    expect(await goals.innerText()).not.toMatch(/Nivel actual|Current level|Aktuelles Niveau/);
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
    await expect(page.locator('#hobbies')).toBeVisible();
    await expect(page.locator('#goals')).toBeVisible();
    expect(
      await page
        .locator('#goals [role="progressbar"]')
        .evaluateAll((bars) => bars.map((bar) => bar.getAttribute('aria-valuenow'))),
    ).toEqual(['60', '40', '70', '20']);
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

test('hero movement follows scroll and resets when reduced motion changes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/es/');
  const art = page.locator('.hero-art img');
  const start = await art.evaluate((element) => getComputedStyle(element).transform);
  // Use native scrolling and observe the rendered behavior rather than implementation variables.
  await page.evaluate(() => window.scrollTo({ top: 280, behavior: 'instant' }));
  await expect
    .poll(() => art.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe(start);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect
    .poll(() => art.evaluate((element) => getComputedStyle(element).transform))
    .toBe('none');
});

test('the hero has no autonomous idle animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/es/');
  const art = page.locator('.hero-art img');
  expect(
    await art.evaluate(
      (element) =>
        element.getAnimations({ subtree: true }).filter((animation) => {
          const timing = animation.effect?.getTiming();
          return timing?.iterations === Infinity;
        }).length,
    ),
  ).toBe(0);
  const initial = await art.evaluate((element) => getComputedStyle(element).transform);
  // Two independent frames verify that an idle hero stays still after initial rendering.
  const afterFrames = await art.evaluate(
    (element) =>
      new Promise((resolve) => {
        requestAnimationFrame(() =>
          requestAnimationFrame(() => resolve(getComputedStyle(element).transform)),
        );
      }),
  );
  expect(afterFrames).toBe(initial);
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
    await page.locator('#goals').screenshot({ path: `artifacts/personal-${label}.png` });
    await page.locator('#hobbies').screenshot({ path: `artifacts/hobbies-${label}.png` });
  }
});
