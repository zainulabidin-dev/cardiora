import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRequestSummary, summaryFilename, summaryRows } from '../src/lib/summary.js';
import { scrollBehavior } from '../src/lib/motion.js';

const record = {
  reference: 'DEMO-ABC123',
  demo: true,
  createdAt: '2026-12-29T10:00:00.000Z',
  name: 'Zain Ul Abidin',
  email: 'zain@example.com',
  phone: '',
  serviceId: 'general-consultation',
  doctorId: 'sample-doctor-3',
  date: '2026-12-30',
  time: '10:30',
  message: 'First visit.',
};
const names = { serviceName: 'General Consultation', doctorName: 'Dr. Clara Example' };

test('summary always carries the demo / not-a-real-booking disclaimer', () => {
  const text = buildRequestSummary(record, names);
  assert.match(text, /not a real booking/i);
  assert.match(text, /not a real clinic/i);
  assert.match(text, /not medical advice/i);
  assert.match(text, /DEMO-ABC123/);
  assert.match(text, /General Consultation/);
  assert.match(text, /Dr\. Clara Example/);
  assert.match(text, /30 December 2026/);
});

test('summary rows omit empty optionals and label sample content', () => {
  const labels = summaryRows(record, names).map(([label]) => label);
  assert.ok(!labels.includes('Phone'));
  assert.ok(labels.includes('Service (sample)'));
  assert.ok(labels.includes('Preferred doctor (sample profile)'));
  assert.deepEqual(summaryRows(null), []);
});

test('summary filename is safe and demo-labelled', () => {
  assert.equal(summaryFilename(record), 'cardiora-DEMO-ABC123-demo-summary.txt');
  assert.equal(summaryFilename({ reference: 'a/b c' }), 'cardiora-a-b-c-demo-summary.txt');
  assert.equal(summaryFilename(null), 'cardiora-demo-request-demo-summary.txt');
});

test('scroll behavior respects reduced motion', () => {
  assert.equal(scrollBehavior(true), 'auto');
  assert.equal(scrollBehavior(false), 'smooth');
});
