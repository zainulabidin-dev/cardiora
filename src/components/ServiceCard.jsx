export default function ServiceCard({ service, onRequest }) {
  return (
    <article className="card service-card" data-tilt>
      <p className="card__tag">{service.category}</p>
      <h3>{service.name}</h3>
      <p>{service.summary}</p>
      <p className="card__meta">
        <span aria-label="Sample duration">{service.duration}</span>
        <span className="badge badge--sample">Sample service</span>
      </p>
      <button type="button" className="btn btn--secondary btn--small" onClick={() => onRequest(service.id)}>
        Request this service
      </button>
    </article>
  );
}
