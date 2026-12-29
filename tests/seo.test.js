import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { faqs } from '../src/lib/data.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('SEO/OG/Twitter meta present and honestly demo-labelled', () => {
  for (const needle of [
    'name="description"',
    'property="og:title"',
    'property="og:description"',
    'property="og:image" content="/og-image.svg"',
    'name="twitter:card" content="summary_large_image"',
    'name="robots"',
  ]) {
    assert.ok(html.includes(needle), `missing ${needle}`);
  }
  assert.match(html, /not a real clinic/i);
  assert.match(html, /not medical advice/i);
  // No invented canonical domain.
  assert.ok(!html.includes('rel="canonical"'));
});

test('JSON-LD parses, has no medical-provider claim, FAQ schema matches visible FAQs', () => {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'JSON-LD block present');
  const schema = JSON.parse(match[1]);
  const types = schema['@graph'].map((node) => node['@type']);
  assert.deepEqual(types, ['WebSite', 'WebPage', 'FAQPage']);
  for (const banned of ['MedicalClinic', 'Physician', 'MedicalOrganization', 'Hospital']) {
    assert.ok(!JSON.stringify(schema).includes(banned), `banned schema type: ${banned}`);
  }
  const faqPage = schema['@graph'].find((node) => node['@type'] === 'FAQPage');
  assert.deepEqual(
    faqPage.mainEntity.map((q) => q.name),
    faqs.map((f) => f.question),
  );
  assert.deepEqual(
    faqPage.mainEntity.map((q) => q.acceptedAnswer.text),
    faqs.map((f) => f.answer),
  );
});
