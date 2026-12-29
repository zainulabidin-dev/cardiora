import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEmail,
  isValidPhone,
  parseDateString,
  toDateString,
  validateAppointment,
} from '../src/lib/validation.js';
import { services, doctors, TIME_SLOTS } from '../src/lib/data.js';

const options = {
  today: '2026-12-23',
  serviceIds: services.map((s) => s.id),
  doctorIds: doctors.map((d) => d.id),
  timeSlots: TIME_SLOTS,
};

const validValues = {
  name: 'Zain Ul Abidin',
  email: 'zain@example.com',
  phone: '+92 300 1234567',
  serviceId: 'cardiology-consultation',
  doctorId: 'sample-doctor-1',
  date: '2026-12-30',
  time: '09:45',
  message: 'First visit.',
  consent: true,
};

test('accepts a complete, valid demo request and cleans it', () => {
  const { valid, errors, cleaned } = validateAppointment(
    { ...validValues, name: '  Zain   Ul Abidin ', email: ' Zain@Example.COM ' },
    options,
  );
  assert.equal(valid, true);
  assert.deepEqual(errors, {});
  assert.equal(cleaned.name, 'Zain Ul Abidin');
  assert.equal(cleaned.email, 'zain@example.com');
});

test('requires name, email, service, date, time and consent', () => {
  const { valid, errors } = validateAppointment({}, options);
  assert.equal(valid, false);
  for (const field of ['name', 'email', 'serviceId', 'date', 'time', 'consent']) {
    assert.ok(errors[field], `expected error for ${field}`);
  }
  // Optional fields stay silent when empty.
  assert.equal(errors.phone, undefined);
  assert.equal(errors.doctorId, undefined);
  assert.equal(errors.message, undefined);
});

test('rejects malformed emails and phone numbers', () => {
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('a@b'), false);
  assert.equal(isValidEmail('a@b.co'), true);
  assert.equal(isValidPhone('call me maybe'), false);
  assert.equal(isValidPhone('+92 300 1234567'), true);

  const { errors } = validateAppointment(
    { ...validValues, email: 'nope', phone: 'abc' },
    options,
  );
  assert.ok(errors.email);
  assert.ok(errors.phone);
});

test('rejects unknown service, doctor and time slot ids', () => {
  const { errors } = validateAppointment(
    { ...validValues, serviceId: 'brain-surgery', doctorId: 'real-person', time: '23:59' },
    options,
  );
  assert.ok(errors.serviceId);
  assert.ok(errors.doctorId);
  assert.ok(errors.time);
});

test('date must be real, not in the past, and within 90 days', () => {
  assert.ok(validateAppointment({ ...validValues, date: '2026-12-22' }, options).errors.date);
  assert.ok(validateAppointment({ ...validValues, date: '2027-06-01' }, options).errors.date);
  assert.ok(validateAppointment({ ...validValues, date: '2026-02-30' }, options).errors.date);
  assert.ok(validateAppointment({ ...validValues, date: '30/12/2026' }, options).errors.date);
  assert.equal(validateAppointment({ ...validValues, date: '2026-12-23' }, options).valid, true);
});

test('message is capped and consent must be explicit', () => {
  const long = validateAppointment({ ...validValues, message: 'x'.repeat(501) }, options);
  assert.ok(long.errors.message);
  const noConsent = validateAppointment({ ...validValues, consent: false }, options);
  assert.ok(noConsent.errors.consent);
  assert.match(noConsent.errors.consent, /demo request/i);
});

test('date helpers round-trip and reject impossible dates', () => {
  assert.equal(toDateString(new Date(2026, 11, 23)), '2026-12-23');
  assert.ok(parseDateString('2026-12-23') instanceof Date);
  assert.equal(parseDateString('2026-13-01'), null);
  assert.equal(parseDateString('garbage'), null);
});

test('stricter email, phone digit-count, name-letter and control-char rules', () => {
  assert.equal(isValidEmail('a..b@example.com'), false);
  assert.equal(isValidEmail('.a@example.com'), false);
  assert.equal(isValidEmail('a@-example.com'), false);
  assert.equal(isValidEmail(`${'a'.repeat(250)}@example.com`), false);
  assert.equal(isValidPhone('123456'), false); // too few digits
  assert.equal(isValidPhone('+1234567890123456'), false); // > E.164 max
  assert.ok(validateAppointment({ ...validValues, name: '123 456' }, options).errors.name);
  const cleaned = validateAppointment({ ...validValues, message: 'hi\u0007 there' }, options);
  assert.equal(cleaned.cleaned.message, 'hi there');
});
