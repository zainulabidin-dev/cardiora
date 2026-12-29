import test from 'node:test';
import assert from 'node:assert/strict';
import { filterArticles, filterDoctors, filterFaqs, filterServices, normalize } from '../src/lib/search.js';
import { articles, doctors, faqs, services } from '../src/lib/data.js';

test('empty search returns everything', () => {
  assert.equal(filterServices(services).length, services.length);
  assert.equal(filterArticles(articles).length, articles.length);
  assert.equal(filterDoctors(doctors).length, doctors.length);
});

test('service search matches name and summary, case-insensitively', () => {
  const byName = filterServices(services, { query: 'BLOOD PRESSURE' });
  assert.ok(byName.some((s) => s.id === 'blood-pressure-review'));
  const multiWord = filterServices(services, { query: 'preventive check' });
  assert.ok(multiWord.some((s) => s.id === 'preventive-health-check'));
});

test('category filter narrows services and articles', () => {
  const heart = filterServices(services, { category: 'Heart health' });
  assert.ok(heart.length > 0 && heart.every((s) => s.category === 'Heart health'));
  const clinic = filterArticles(articles, { category: 'Visiting a clinic' });
  assert.ok(clinic.length > 0 && clinic.every((a) => a.category === 'Visiting a clinic'));
});

test('search and category combine; no match yields an empty list', () => {
  assert.deepEqual(filterServices(services, { query: 'zzzz-nothing' }), []);
  assert.deepEqual(filterArticles(articles, { query: 'sleep', category: 'Visiting a clinic' }), []);
  const sleep = filterArticles(articles, { query: 'sleep' });
  assert.ok(sleep.some((a) => a.id === 'sleep-and-heart-health'));
});

test('normalize strips accents and surrounding space', () => {
  assert.equal(normalize('  Café  '), 'cafe');
  assert.equal(normalize(null), '');
});

test('FAQ search matches question and answer text, multi-word', () => {
  assert.equal(filterFaqs(faqs).length, faqs.length);
  assert.ok(filterFaqs(faqs, { query: 'real clinic' }).some((f) => f.id === 'faq-demo'));
  assert.ok(filterFaqs(faqs, { query: 'localstorage' }).some((f) => f.id === 'faq-booking'));
  assert.deepEqual(filterFaqs(faqs, { query: 'zzzz-nothing' }), []);
});
