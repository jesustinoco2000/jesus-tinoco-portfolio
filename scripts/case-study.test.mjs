/** Publication boundaries: private media never becomes a public embed accidentally. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderCaseStudy, validateMedia } from '../site/case-study.mjs';

const profile = {
  name: 'Jesús Tinoco',
  email: 'test@example.com',
  github: 'https://github.com/jesustinoco2000',
};
const id = 'synthetic_video_id_12345';

test('a disabled or private video never exposes its identifier or player', () => {
  for (const locale of ['es', 'en', 'de']) {
    const html = renderCaseStudy(locale, profile, { driveFileId: id, public: false });
    assert.ok(!html.includes(id));
    assert.ok(!html.includes('<iframe'));
    assert.ok(!html.includes('data-load-video'));
    assert.ok(!html.includes('drive.google.com'));
  }
});

test('a confirmed public video offers explicit loading without an initial iframe', () => {
  for (const locale of ['es', 'en', 'de']) {
    const html = renderCaseStudy(locale, profile, { driveFileId: id, public: true });
    assert.ok(html.includes('data-load-video'));
    assert.ok(html.includes(id));
    assert.ok(!html.includes('<iframe'));
    assert.ok(html.includes('noscript'));
    assert.ok(!html.includes('undefined'));
    assert.ok(html.includes('<figcaption'));
  }
});

test('invalid public video identifiers fail rather than becoming iframe URLs', () => {
  for (const invalid of ['', 'https://example.com', '"><script>alert(1)</script>', '../private']) {
    assert.throws(() => validateMedia({ driveFileId: invalid, public: true }));
  }
});

test('case translations include the owner-declared 85 percent development estimate', () => {
  for (const locale of ['es', 'en', 'de']) {
    const html = renderCaseStudy(locale, profile, { driveFileId: null, public: false });
    assert.ok(html.includes(`lang="${locale}"`));
    for (const name of ['Roboflow', 'Google Colab', 'Jetson', 'YOLO'])
      assert.ok(html.includes(name));
    assert.ok(html.includes('aria-valuenow="85"'));
    assert.equal((html.match(/data-segment="full"/g) ?? []).length, 17);
    assert.ok(html.includes('segmented-progress__note'));
    assert.ok(html.includes('https://github.com/jesustinoco2000/AI_PISTACHIO_CLASSIFIER'));
  }
});
