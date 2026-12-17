/** Progress semantics: unknown is not zero; study progress is not a credential. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderPersonalSections, validateGoals } from '../site/personal.mjs';

const unknown = { az104StudyPercent: null, germanCurrent: null, germanTarget: null };
test('unknown progress renders without a misleading progress indicator in all languages', () => {
  for (const locale of ['es', 'en', 'de']) {
    const html = renderPersonalSections(locale, unknown);
    assert.ok(html.includes('id="hobbies"') && html.includes('id="goals"'));
    assert.ok(
      !html.includes('role="progressbar"') && !/\d+(?:\.\d+)?%/.test(html.replace(/<[^>]*>/g, '')),
    );
  }
});
test('confirmed progress supports zero and completion without claiming certification', () => {
  for (const percent of [0, 65, 100]) {
    const html = renderPersonalSections('es', { ...unknown, az104StudyPercent: percent });
    assert.ok(html.includes(`aria-valuenow="${percent}"`));
    assert.ok(html.includes('no equivale a una certificación obtenida'));
  }
});
test('invalid progress and CEFR data fail the build', () => {
  for (const percent of [-1, 101, NaN, '65', undefined]) {
    assert.throws(() => validateGoals({ ...unknown, az104StudyPercent: percent }));
  }
  assert.throws(() => validateGoals({ ...unknown, germanCurrent: '<script>' }));
  assert.doesNotThrow(() => validateGoals({ ...unknown, germanCurrent: 'A1', germanTarget: 'B2' }));
});

test('German study completion is independent of the CEFR level', () => {
  const html = renderPersonalSections('en', {
    ...unknown,
    germanCurrent: 'A1',
    germanTarget: 'B2',
    germanStudyPercent: 40,
  });
  assert.ok(html.includes('aria-valuenow="40"'));
  assert.ok(html.includes('>A1<') && html.includes('>B2<'));
  assert.throws(() => validateGoals({ ...unknown, germanStudyPercent: '40' }));
});
