/** Learning plans preserve supplied values without implying earned credentials. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderPersonalSections, validateGoals } from '../site/personal.mjs';

const ids = ['german-a2', 'ab620', 'terraform', 'aws-cloud-practitioner'];
const unknown = { items: ids.map((id) => ({ id, percent: null })) };

test('unknown study progress remains neutral in all languages', () => {
  for (const locale of ['es', 'en', 'de']) {
    const html = renderPersonalSections(locale, unknown);
    assert.ok(html.includes('id="hobbies"') && html.includes('id="goals"'));
    assert.ok(!html.includes('role="progressbar"'));
    assert.ok(!/\d+(?:\.\d+)?%/.test(html.replace(/<[^>]*>/g, '')));
  }
});

test('0 and 100 are valid study percentages without awarding a credential', () => {
  for (const percent of [0, 65, 100]) {
    const html = renderPersonalSections('es', { items: [{ id: 'ab620', percent }] });
    assert.ok(html.includes(`aria-valuenow="${percent}"`));
    assert.ok(html.includes('no equivalen a certificaciones obtenidas'));
  }
});

test('invalid percentages, unsupported IDs and duplicates cannot be published', () => {
  for (const percent of [-1, 101, NaN, Infinity, '65', undefined]) {
    assert.throws(() => validateGoals({ items: [{ id: 'ab620', percent }] }));
  }
  assert.throws(() => validateGoals({ items: [{ id: '<script>', percent: 40 }] }));
  assert.throws(() =>
    validateGoals({
      items: [
        { id: 'ab620', percent: 40 },
        { id: 'ab620', percent: 60 },
      ],
    }),
  );
  assert.throws(() => validateGoals({}));
});

test('the four selected goals retain the exact user-provided study values', () => {
  const goals = { items: ids.map((id, i) => ({ id, percent: [60, 40, 70, 20][i] })) };
  for (const locale of ['es', 'en', 'de']) {
    const html = renderPersonalSections(locale, goals);
    assert.equal((html.match(/class="goal-item"/g) ?? []).length, 4);
    for (const percent of [60, 40, 70, 20]) assert.ok(html.includes(`aria-valuenow="${percent}"`));
    for (const title of ['A2', 'AB-620', 'Terraform', 'CLF-C02']) assert.ok(html.includes(title));
    assert.ok(!html.includes('AZ-104'));
  }
});

test('A2 is the learning target, not a current proficiency inferred from sixty percent', () => {
  const html = renderPersonalSections('es', { items: [{ id: 'german-a2', percent: 60 }] });
  assert.ok(html.includes('Alemán · objetivo A2'));
  assert.ok(!html.includes('Nivel actual'));
});
