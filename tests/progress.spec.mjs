/** Shared progress behavior: exact values, visible unknowns and no JavaScript dependency. */
import { test, expect } from '@playwright/test';
import { readFile, mkdir } from 'node:fs/promises';

const languages = ['es', 'en', 'de'];

for (const language of languages) {
  test(`${language}: project progress is shared and proposed work stays unknown`, async ({
    page,
  }) => {
    await page.goto(`/${language}/#projects`);
    const featured = page.locator('.featured .segmented-progress');
    await expect(featured.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '85');
    await expect(featured.locator('[data-segment="full"]')).toHaveCount(17);
    await expect(featured.locator('[data-segment="empty"]')).toHaveCount(3);
    const proposals = page.locator('.project-list .segmented-progress');
    await expect(proposals).toHaveCount(2);
    for (const proposal of await proposals.all()) {
      await expect(proposal.getByRole('progressbar')).toHaveCount(0);
      await expect(proposal.locator('[aria-valuenow]')).toHaveCount(0);
      expect(await proposal.innerText()).not.toMatch(/\d+(?:[.,]\d+)?\s*%/);
    }
    const goals = page.locator('#goals .segmented-progress');
    await expect(goals).toHaveCount(4);
    for (const [index, value] of [60, 40, 70, 20].entries()) {
      const goal = goals.nth(index);
      await expect(goal.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(value));
      await expect(goal.locator('.segmented-progress__value')).toHaveText(`${value}%`);
      await expect(goal.locator('[data-segment="full"]')).toHaveCount(value / 5);
      await expect(goal.locator('.segmented-progress__label')).toContainText(/estudio|study|Lern/i);
    }
    await page.goto(`/${language}/projects/pistachio/`);
    const detail = page.locator('.segmented-progress');
    await expect(detail.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '85');
    await expect(detail.locator('[data-segment="full"]')).toHaveCount(17);
  });
}

for (const [value, full, partial] of [
  [0, 0, 0],
  [100, 20, 0],
  [85, 17, 0],
  [87, 17, 1],
]) {
  test(`server-rendered ${value}% has exact segment coverage without JavaScript`, async ({
    browser,
  }) => {
    const { renderProgress } = await import('../site/progress.mjs');
    const css = await readFile(new URL('../site/progress.css', import.meta.url), 'utf8');
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 360, height: 500 },
    });
    const page = await context.newPage();
    await page.setContent(
      `<!doctype html><html lang="en"><head><style>${css}</style></head><body><main>${renderProgress({ value, label: 'Study plan' })}</main></body></html>`,
    );
    const component = page.locator('.segmented-progress');
    const bar = component.getByRole('progressbar', { name: 'Study plan' });
    await expect(bar).toHaveAttribute('aria-valuenow', String(value));
    await expect(component.locator('.segmented-progress__value')).toHaveText(`${value}%`);
    await expect(component.locator('[data-segment]')).toHaveCount(20);
    await expect(component.locator('[data-segment="full"]')).toHaveCount(full);
    await expect(component.locator('[data-segment="partial"]')).toHaveCount(partial);
    // Measure rendered coverage rather than trusting inline styles or state labels.
    const coverage = await component.locator('[data-segment]').evaluateAll(
      (segments) =>
        segments.reduce((sum, segment) => {
          const fill = Number.parseFloat(getComputedStyle(segment, '::before').width);
          return sum + fill / segment.getBoundingClientRect().width;
        }, 0) * 5,
    );
    expect(coverage).toBeCloseTo(value, 0);
    const bounds = await component.boundingBox();
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(360);
    await context.close();
  });
}

test('unknown progress stays visible without a numerical progress role', async ({ browser }) => {
  const { renderProgress } = await import('../site/progress.mjs');
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.setContent(
    renderProgress({ value: null, label: 'German study', unknownLabel: 'Not yet defined' }),
  );
  await expect(page.getByText('Not yet defined')).toBeVisible();
  await expect(page.getByRole('progressbar')).toHaveCount(0);
  await expect(page.locator('[aria-valuenow]')).toHaveCount(0);
  expect(await page.locator('body').innerText()).not.toMatch(/\d+\s*%/);
  await context.close();
});

test('capture progress closeups on desktop and mobile', async ({ page }) => {
  await mkdir('artifacts', { recursive: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [label, width] of [
    ['desktop', 1440],
    ['mobile', 390],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/es/#projects');
    await page
      .locator('.featured .segmented-progress')
      .screenshot({ path: `artifacts/progress-${label}.png` });
    await page
      .locator('#goals .segmented-progress')
      .first()
      .screenshot({ path: `artifacts/progress-goals-${label}.png` });
    // Section evidence excludes the sticky navigation only during the screenshot.
    await page.locator('#goals').screenshot({
      path: `artifacts/goals-${label}.png`,
      style: '.header { visibility: hidden; }',
    });
  }
});
