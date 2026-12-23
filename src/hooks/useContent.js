import { useCallback, useEffect, useState } from 'react';
import { articles, doctors, faqs, services } from '../lib/data.js';

/**
 * Loads the (local, sample) site content through an async boundary so the UI
 * exercises real loading / error / ready states — the same shape a future
 * API fetch would have. Content itself ships in src/lib/data.js.
 */
export function useContent({ delayMs = 450 } = {}) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });

  const load = useCallback(() => {
    setState({ status: 'loading', data: null, error: null });
    const timer = setTimeout(() => {
      try {
        if (!services.length || !articles.length) {
          throw new Error('Content is unavailable right now.');
        }
        setState({ status: 'ready', data: { services, doctors, articles, faqs }, error: null });
      } catch (err) {
        setState({ status: 'error', data: null, error: err });
      }
    }, delayMs);
    return () => clearTimeout(timer);
  }, [delayMs]);

  useEffect(() => load(), [load]);

  return { ...state, reload: load };
}
