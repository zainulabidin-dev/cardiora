import { useEffect, useRef } from 'react';
import HeartbeatLine from '../components/HeartbeatLine.jsx';

export default function ArticleView({ article, onBack }) {
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    window.scrollTo({ top: 0 });
  }, [article.id]);

  return (
    <article className="article-view" aria-labelledby="article-title">
      <div className="container container--narrow">
        <button type="button" className="btn btn--ghost btn--small article-view__back" onClick={onBack}>
          ← Back to health articles
        </button>
        <p className="eyebrow">
          {article.category} · {article.readTime} · General information
        </p>
        <h1 id="article-title" ref={titleRef} tabIndex={-1}>
          {article.title}
        </h1>
        <p className="article-view__excerpt">{article.excerpt}</p>
        <HeartbeatLine className="article-view__heartbeat" />
        <div className="article-view__body">
          {article.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <aside className="article-view__disclaimer" aria-label="Medical disclaimer">
          <strong>General information only.</strong> This article is educational content for a demo
          website. It is not medical advice, diagnosis or treatment, and it does not replace a
          qualified clinician who knows your history. For urgent symptoms, contact your local
          emergency services.
        </aside>
        <button type="button" className="btn btn--secondary" onClick={onBack}>
          ← Back to all articles
        </button>
      </div>
    </article>
  );
}
