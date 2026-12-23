import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import { EmptyState } from '../components/StatusMessage.jsx';
import { ARTICLE_CATEGORIES } from '../lib/data.js';
import { filterArticles } from '../lib/search.js';
import { pluralize } from '../lib/format.js';

export default function ArticlesSection({ articles, onOpen }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const results = useMemo(() => filterArticles(articles, { query, category }), [articles, query, category]);

  const reset = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <section className="section" id="articles" aria-labelledby="articles-title">
      <div className="container">
        <SectionHeading
          id="articles-title"
          eyebrow="Health articles · general information"
          title="Read, understand, breathe"
          lead="Plain-language articles about heart health and everyday wellbeing. General information only — never medical advice, diagnosis or treatment."
        />

        <div className="toolbar" role="search">
          <div className="field toolbar__search">
            <label htmlFor="article-search">Search articles</label>
            <input
              id="article-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “sleep” or “blood pressure”"
            />
          </div>
          <div className="toolbar__filters" role="group" aria-label="Filter articles by category">
            {ARTICLE_CATEGORIES.map((cat) => (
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
          Showing {pluralize(results.length, 'article')}
          {category !== 'All' ? ` in ${category}` : ''}
          {query ? ` matching “${query}”` : ''}.
        </p>

        {results.length ? (
          <div className="card-grid">
            {results.map((article) => (
              <ArticleCard key={article.id} article={article} onOpen={onOpen} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No articles match that search"
            message="Try a different word, or clear the filters to browse every article."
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
