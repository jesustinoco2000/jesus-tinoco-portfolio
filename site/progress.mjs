/**
 * Server-rendered, twenty-segment progress indicator.
 * A null value means unknown, never an indeterminate running operation.
 */
const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character],
  );

/** Preserve exact displayed/accessible values; partial segments are not rounded. */
export function renderProgress({
  value,
  label,
  accessibleLabel = label,
  unknownLabel = 'To be defined',
  note = '',
}) {
  if (
    value !== null &&
    (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100)
  ) {
    throw new TypeError('Progress must be null or a finite number between 0 and 100.');
  }
  if (typeof label !== 'string' || !label.trim()) {
    throw new TypeError('Progress requires a non-empty text label.');
  }
  if (typeof accessibleLabel !== 'string' || !accessibleLabel.trim()) {
    throw new TypeError('Progress requires a non-empty accessible label.');
  }
  if (typeof unknownLabel !== 'string' || !unknownLabel.trim() || typeof note !== 'string') {
    throw new TypeError('Progress annotations must be text; the unknown label must not be empty.');
  }

  const known = value !== null;
  const segments = Array.from({ length: 20 }, (_, index) => {
    const fill = known ? Math.max(0, Math.min(1, (value - index * 5) / 5)) : 0;
    const state = fill === 1 ? 'full' : fill > 0 ? 'partial' : 'empty';
    // Known progressbar children are presentational; unknown tracks are hidden below.
    // Only the partial segment needs a custom width; full/empty states are CSS constants.
    const partial = state === 'partial' ? ` style="--segment-fill:${fill * 100}%"` : '';
    return `<span class="segmented-progress__segment" data-segment="${state}"${partial}></span>`;
  }).join('');
  const semantics = known
    ? `role="progressbar" aria-label="${escape(accessibleLabel)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"`
    : 'aria-hidden="true"';
  const display = known ? `${value}%` : escape(unknownLabel);

  return `<div class="segmented-progress" data-progress-state="${known ? 'known' : 'unknown'}">
  <div class="segmented-progress__heading"><span class="segmented-progress__label">${escape(label)}</span><span class="segmented-progress__value"${known ? ' aria-hidden="true"' : ''}>${display}</span></div>
  <div class="segmented-progress__track" ${semantics}>${segments}</div>
  ${note ? `<p class="segmented-progress__note">${escape(note)}</p>` : ''}
</div>`;
}
