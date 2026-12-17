/** Shared component contract: precise values, honest unknowns and escaped labels. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderProgress } from '../site/progress.mjs';

test('known progress preserves exact values and segment coverage at boundaries', () => {
  for (const [value, full, partial] of [
    [0, 0, 0],
    [85, 17, 0],
    [87.5, 17, 1],
    [100, 20, 0],
  ]) {
    const html = renderProgress({ value, label: 'Project progress' });
    assert.ok(html.includes(`aria-valuenow="${value}"`));
    assert.equal((html.match(/data-segment=/g) ?? []).length, 20);
    assert.equal((html.match(/data-segment="full"/g) ?? []).length, full);
    assert.equal((html.match(/data-segment="partial"/g) ?? []).length, partial);
    if (value === 87.5) assert.ok(html.includes('--segment-fill:50%'));
  }
});

test('unknown is a visible annotation, not a running task or an invented zero', () => {
  const html = renderProgress({ value: null, label: 'Study plan', unknownLabel: 'Not recorded' });
  assert.ok(html.includes('Not recorded'));
  assert.ok(!html.includes('role="progressbar"') && !html.includes('aria-valuenow'));
  assert.ok(!html.replace(/<[^>]*>/g, '').includes('0%'));
});

test('invalid progress cannot silently clamp or coerce into an apparent measurement', () => {
  for (const value of [-1, 101, NaN, Infinity, '85', undefined, true]) {
    assert.throws(() => renderProgress({ value, label: 'Project' }));
  }
  assert.throws(() => renderProgress({ value: 85, label: '' }));
});

test('labels and notes cannot inject HTML or attributes', () => {
  const html = renderProgress({ value: 85, label: '"><script>alert(1)</script>', note: '<img>' });
  assert.ok(!html.includes('<script>') && !html.includes('<img>'));
  assert.ok(html.includes('&lt;script&gt;') && html.includes('&lt;img&gt;'));
});

test('a concise visible label can retain a context-specific accessible name', () => {
  const html = renderProgress({
    value: 40,
    label: 'Study plan',
    accessibleLabel: 'AB-620 study plan',
  });
  assert.ok(html.includes('aria-label="AB-620 study plan"'));
  assert.ok(html.includes('segmented-progress__label">Study plan<'));
});
