import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { EmptyState } from '../components/StatusMessage.jsx';
import { filterFaqs } from '../lib/search.js';
import { pluralize } from '../lib/format.js';

export default function FaqSection({ faqs }) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => filterFaqs(faqs, { query }), [faqs, query]);

  return (
    <section className="section section--tinted" id="faq" aria-labelledby="faq-title">
      <div className="container container--narrow">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Honest answers, up front"
          lead="What this demo is, what it is not, and what happens to anything you type here."
        />
        <div className="toolbar" role="search">
          <div className="field toolbar__search">
            <label htmlFor="faq-search">Search frequently asked questions</label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “booking”, “data” or “real clinic”"
              aria-describedby="faq-results-count"
            />
          </div>
          {query ? (
            <button type="button" className="btn btn--ghost btn--small" onClick={() => setQuery('')}>
              Clear FAQ search
            </button>
          ) : null}
        </div>
        <p className="results-count" id="faq-results-count" aria-live="polite">
          Showing {pluralize(results.length, 'answer')}
          {query ? ` matching “${query}”` : ''}.
        </p>
        {results.length ? (
          <FaqAccordion faqs={results} />
        ) : (
          <EmptyState
            title="No answers match that search"
            message="Try a shorter word, or clear the search to see every answer again."
            action={
              <button type="button" className="btn btn--secondary" onClick={() => setQuery('')}>
                Clear FAQ search
              </button>
            }
          />
        )}
      </div>
    </section>
  );
}
