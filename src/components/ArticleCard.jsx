export default function ArticleCard({ article, onOpen }) {
  return (
    <article className="card article-card" data-tilt>
      <p className="card__tag">
        {article.category} · {article.readTime}
      </p>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <button
        type="button"
        className="btn btn--secondary btn--small"
        onClick={() => onOpen(article.id)}
        aria-label={`Read article: ${article.title}`}
      >
        Read article
      </button>
    </article>
  );
}
