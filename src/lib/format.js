import { parseDateString } from './validation.js';

/** '2026-12-24' -> 'Thursday, 24 December 2026' (falls back to the raw value). */
export function formatDate(value) {
  const date = parseDateString(value);
  if (!date) return value;
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}
