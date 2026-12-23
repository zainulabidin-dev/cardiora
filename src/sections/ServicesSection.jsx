import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { EmptyState } from '../components/StatusMessage.jsx';
import { SERVICE_CATEGORIES } from '../lib/data.js';
import { filterServices } from '../lib/search.js';
import { pluralize } from '../lib/format.js';

export default function ServicesSection({ services, onRequest }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const results = useMemo(() => filterServices(services, { query, category }), [services, query, category]);

  const reset = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          eyebrow="Services · sample listings"
          title="Care for the heart, and the everyday"
          lead="Search or filter the sample services below. Each listing shows how a real clinic could present care clearly — durations and details are illustrative."
        />

        <div className="toolbar" role="search">
          <div className="field toolbar__search">
            <label htmlFor="service-search">Search services</label>
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “blood pressure” or “check”"
            />
          </div>
          <div className="toolbar__filters" role="group" aria-label="Filter services by category">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${category === cat ? 'is-active' : ''}`}
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="results-count" aria-live="polite">
          Showing {pluralize(results.length, 'sample service')}
          {category !== 'All' ? ` in ${category}` : ''}
          {query ? ` matching “${query}”` : ''}.
        </p>

        {results.length ? (
          <div className="card-grid">
            {results.map((service) => (
              <ServiceCard key={service.id} service={service} onRequest={onRequest} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No services match that search"
            message="Try a shorter word, or clear the filters to see every sample service again."
            action={
              <button type="button" className="btn btn--secondary" onClick={reset}>
                Clear search and filters
              </button>
            }
          />
        )}
      </div>
    </section>
  );
}
