/** Case-study navigation, responsive layout and privacy regressions. */
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const languages = ['es', 'en', 'de'];
const casePath = (language) => `/${language}/projects/pistachio/`;
const restrictedCopy = {
  es: /privado|restringido/i,
  en: /private|restricted/i,
  de: /privat|eingeschränkt/i,
};

for (const language of languages) {
  test(`${language}: open the pistachio case from home and return to projects`, async ({
    page,
  }) => {
    await page.goto(`/${language}/#projects`);
    await page.locator('a[href="./projects/pistachio/"]').first().click();
    await expect(page).toHaveURL(new RegExp(`${casePath(language)}$`));
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main')).toContainText(restrictedCopy[language]);
    await page.locator('a[href="../../#projects"]').first().click();
    await expect(page).toHaveURL(new RegExp(`/${language}/#projects$`));
    await expect(page.locator('#projects')).toBeVisible();
  });

  for (const width of [360, 390, 768, 1440]) {
    test(`${language}: case layout at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const failures = [];
      page.on('pageerror', (error) => failures.push(error.message));
      page.on('response', (response) => {
        if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1:8080'))
          failures.push(`${response.status()} ${response.url()}`);
      });
      await page.goto(casePath(language));
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('h1')).toBeVisible();
      const size = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(size.content).toBeLessThanOrEqual(size.viewport + 1);
      await page.locator('footer').scrollIntoViewIfNeeded();
      await expect(page.locator('footer')).toBeVisible();
      expect(failures).toEqual([]);
    });
  }

  test(`${language}: case WCAG A/AA automated scan`, async ({ page }) => {
    await page.goto(casePath(language));
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(scan.violations, JSON.stringify(scan.violations, null, 2)).toEqual([]);
  });

  test(`${language}: pending video has no iframe or Drive traffic`, async ({ page }) => {
    const driveRequests = [];
    page.on('request', (request) => {
      if (/https:\/\/(?:drive|docs)\.google\.com\//i.test(request.url()))
        driveRequests.push(request.url());
    });
    // Block external video traffic even if a future regression accidentally tries it.
    await page.route(/https:\/\/(?:drive|docs)\.google\.com\//i, (route) => route.abort());
    await page.goto(casePath(language));
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.locator('[data-load-video]')).toHaveCount(0);
    await expect(
      page.locator('a[href*="drive.google.com"], a[href*="docs.google.com"]'),
    ).toHaveCount(0);
    expect(driveRequests).toEqual([]);
  });
}

test('switching languages keeps the same case study', async ({ page }) => {
  await page.goto(casePath('es'));
  for (const language of ['en', 'de', 'es']) {
    await page.locator(`a[hreflang="${language}"], a[lang="${language}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${casePath(language)}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', language);
  }
});

test('the case study remains readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  for (const language of languages) {
    await page.goto(`http://127.0.0.1:8080${casePath(language)}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main')).toContainText('Jetson');
    await expect(page.locator('main')).toContainText(restrictedCopy[language]);
    await expect(page.locator('a[href="../../#projects"]').first()).toBeVisible();
    await expect(page.locator('iframe')).toHaveCount(0);
  }
  await context.close();
});

test('a configured public video loads only after activation without autoplay', async ({ page }) => {
  const { renderCaseStudy } = await import('../site/case-study.mjs');
  const fakeId = 'synthetic_video_012345';
  const html = renderCaseStudy(
    'es',
    {
      name: 'Test Engineer',
      email: 'engineer@example.com',
      github: 'https://github.com/example',
      linkedin: 'https://www.linkedin.com/in/example',
    },
    { driveFileId: fakeId, public: true },
  );
  const requests = [];
  page.on('request', (request) => {
    if (request.url().startsWith('https://drive.google.com/')) requests.push(request.url());
  });
  // The fake ID is intentionally not a real Drive resource. The response is local.
  await page.route('https://drive.google.com/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<!doctype html><html lang="es"><title>Vídeo de prueba</title><body>Reproductor simulado</body></html>',
    }),
  );
  await page.route('**/es/projects/pistachio/', (route) =>
    route.fulfill({ contentType: 'text/html', body: html }),
  );
  await page.goto(casePath('es'));
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(requests).toEqual([]);
  const initialStatus = await page.locator('#demo-status').innerText();
  await page.locator('[data-load-video]').click();
  const player = page.locator('iframe');
  await expect(player).toHaveAttribute('src', `https://drive.google.com/file/d/${fakeId}/preview`);
  await expect(player).toBeFocused();
  await expect(page.locator('[data-load-video]')).toHaveCount(0);
  await expect(page.locator('#demo-status')).not.toHaveText(initialStatus);
  await expect(player).toHaveAttribute('title', /\S/);
  await expect.poll(() => requests.length).toBe(1);
  expect(await player.getAttribute('allow')).not.toContain('autoplay');
});

test('capture case-study desktop and mobile evidence', async ({ page }) => {
  await mkdir('artifacts', { recursive: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [label, width, height] of [
    ['desktop', 1440, 1000],
    ['mobile', 390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(casePath('es'));
    await page.screenshot({ path: `artifacts/case-${label}.png`, fullPage: true });
    await page.screenshot({ path: `artifacts/case-hero-${label}.png`, fullPage: false });
  }
});
