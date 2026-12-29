// Pure search/filter helpers for services and articles.
// Unit-tested in tests/search.test.js.

export function normalize(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchesQuery(fields, query) {
  const q = normalize(query);
  if (!q) return true;
  const haystack = normalize(fields.filter(Boolean).join(' '));
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function filterServices(services, { query = '', category = 'All' } = {}) {
  return services.filter((service) => {
    if (category && category !== 'All' && service.category !== category) return false;
    return matchesQuery([service.name, service.category, service.summary, service.details], query);
  });
}

export function filterArticles(articles, { query = '', category = 'All' } = {}) {
  return articles.filter((article) => {
    if (category && category !== 'All' && article.category !== category) return false;
    return matchesQuery([article.title, article.category, article.excerpt], query);
  });
}

export function filterDoctors(doctors, { query = '' } = {}) {
  return doctors.filter((doctor) =>
    matchesQuery([doctor.name, doctor.role, doctor.focus, doctor.languages], query),
  );
}

export function filterFaqs(faqs, { query = '' } = {}) {
  return faqs.filter((faq) => matchesQuery([faq.question, faq.answer], query));
}
