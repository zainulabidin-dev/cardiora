/** Shared loading / empty / error states. */
export function LoadingState({ label = 'Loading content…' }) {
  return (
    <div className="status status--loading" role="status" aria-live="polite">
      <span className="status__pulse" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="status status--empty" role="status">
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong while loading this content.', onRetry }) {
  return (
    <div className="status status--error" role="alert">
      <h3>We could not load this section</h3>
      <p>{message}</p>
      {onRetry ? (
        <button type="button" className="btn btn--secondary" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}
