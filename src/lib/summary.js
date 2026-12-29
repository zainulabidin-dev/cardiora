// Pure plain-text summary for a saved DEMO appointment request.
// Used by the print / copy / download actions; unit-tested in tests/summary.test.js.
import { formatDate } from './format.js';

export const DEMO_SUMMARY_DISCLAIMER =
  'DEMO REQUEST ONLY — This is not a real booking. CARDIORA is a demo frontend, ' +
  'not a real clinic. Nothing was sent to a clinic, no appointment exists, and ' +
  'this summary is not medical advice. Doctor and service details are sample content.';

/** Ordered [label, value] rows for a demo request record. Empty optionals omitted. */
export function summaryRows(record, { serviceName, doctorName } = {}) {
  if (!record || typeof record !== 'object') return [];
  const rows = [
    ['Demo reference', record.reference],
    ['Name', record.name],
    ['Email', record.email],
    ['Phone', record.phone],
    ['Service (sample)', serviceName || record.serviceId],
    ['Preferred doctor (sample profile)', record.doctorId ? doctorName || record.doctorId : ''],
    ['Preferred date', record.date ? formatDate(record.date) : ''],
    ['Preferred time', record.time],
    ['Message', record.message],
    ['Saved in this browser', record.createdAt ? new Date(record.createdAt).toLocaleString('en-GB') : ''],
  ];
  return rows.filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '');
}

/** Plain-text summary, safe to copy, download or print. Always carries the demo disclaimer. */
export function buildRequestSummary(record, names = {}) {
  const lines = ['CARDIORA — Demo appointment request summary', '', DEMO_SUMMARY_DISCLAIMER, ''];
  for (const [label, value] of summaryRows(record, names)) lines.push(`${label}: ${value}`);
  lines.push('', 'Stored only in the visitor\'s browser (localStorage). Clear it any time from the appointment section.');
  return lines.join('\n');
}

export function summaryFilename(record) {
  const ref = String(record?.reference ?? 'demo-request').replace(/[^A-Za-z0-9_-]+/g, '-');
  return `cardiora-${ref}-demo-summary.txt`;
}
