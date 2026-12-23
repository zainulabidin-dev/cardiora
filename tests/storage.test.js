import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addRequest,
  createRequestRecord,
  parseRequests,
  serializeRequests,
} from '../src/lib/storage.js';
import { articles, doctors, services } from '../src/lib/data.js';

const cleaned = {
  name: 'Zain Ul Abidin',
  email: 'zain@example.com',
  phone: '',
  serviceId: 'general-consultation',
  doctorId: '',
  date: '2026-12-30',
  time: '10:30',
  message: '',
  consent: true,
};

test('createRequestRecord marks the record as demo with a reference', () => {
  const record = createRequestRecord(cleaned, { now: new Date('2026-12-23T10:00:00Z'), id: 'DEMO-TEST' });
  assert.equal(record.reference, 'DEMO-TEST');
  assert.equal(record.demo, true);
  assert.equal(record.createdAt, '2026-12-23T10:00:00.000Z');
  assert.equal(record.serviceId, 'general-consultation');
});

test('parseRequests survives corrupt or unexpected stored data', () => {
  assert.deepEqual(parseRequests(null), []);
  assert.deepEqual(parseRequests('not json {'), []);
  assert.deepEqual(parseRequests('{"nope":true}'), []);
  assert.deepEqual(parseRequests('[{"bad":1}, 42, null]'), []);
});

test('serialize/parse round-trips valid records', () => {
  const record = createRequestRecord(cleaned, { id: 'DEMO-1' });
  assert.deepEqual(parseRequests(serializeRequests([record])), [record]);
});

test('addRequest keeps newest first and caps the list', () => {
  let list = [];
  for (let i = 0; i < 25; i += 1) {
    list = addRequest(list, createRequestRecord(cleaned, { id: `DEMO-${i}` }));
  }
  assert.equal(list.length, 20);
  assert.equal(list[0].reference, 'DEMO-24');
});

test('sample content honesty: doctors are labelled sample, no ratings anywhere', () => {
  for (const doctor of doctors) {
    assert.match(`${doctor.name} ${doctor.role}`, /sample|demo|example|placeholder/i);
  }
  const allText = JSON.stringify({ services, doctors, articles }).toLowerCase();
  for (const banned of ['testimonial', '5-star', 'five-star', 'patients served', 'success rate']) {
    assert.ok(!allText.includes(banned), `unexpected claim found: ${banned}`);
  }
});
