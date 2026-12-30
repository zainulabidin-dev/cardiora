import { useEffect, useRef, useState } from 'react';
import { buildRequestSummary, summaryFilename, summaryRows } from '../lib/summary.js';

/**
 * Printable / copyable / downloadable summary of one saved DEMO request.
 * Every rendering carries the demo disclaimer; printing isolates this panel
 * via the `printing-summary` class handled in styles/index.css.
 */
export default function AppointmentSummary({ record, serviceName, doctorName }) {
  const [feedback, setFeedback] = useState('');
  const rootRef = useRef(null);
  const rows = summaryRows(record, { serviceName, doctorName });
  const text = buildRequestSummary(record, { serviceName, doctorName });

  useEffect(() => {
    const cleanup = () => {
      document.documentElement.classList.remove('printing-summary');
      rootRef.current?.classList.remove('is-print-target');
    };
    window.addEventListener('afterprint', cleanup);
    return () => window.removeEventListener('afterprint', cleanup);
  }, []);

  const print = () => {
    rootRef.current?.classList.add('is-print-target');
    document.documentElement.classList.add('printing-summary');
    window.print();
    // afterprint cleanup above; fallback for browsers that skip it:
    setTimeout(() => {
      document.documentElement.classList.remove('printing-summary');
      rootRef.current?.classList.remove('is-print-target');
    }, 1000);
  };

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      setFeedback('Demo summary copied to your clipboard.');
    } catch {
      setFeedback('Copy is unavailable in this browser — use Download or Print instead.');
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = summaryFilename(record);
    link.click();
    URL.revokeObjectURL(url);
    setFeedback('Demo summary downloaded as a text file.');
  };

  return (
    <div className="request-summary print-summary" ref={rootRef}>
      <p className="request-summary__disclaimer">
        <strong>Demo request only — not a real booking.</strong> CARDIORA is a demo frontend, not a
        real clinic. Nothing was sent anywhere and no appointment exists. Sample service/doctor
        details; not medical advice.
      </p>
      <dl className="form-success__details">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="request-summary__actions no-print">
        <button type="button" className="btn btn--secondary btn--small" onClick={print}>
          Print demo summary
        </button>
        <button type="button" className="btn btn--ghost btn--small" onClick={copy}>
          Copy summary
        </button>
        <button type="button" className="btn btn--ghost btn--small" onClick={download}>
          Download (.txt)
        </button>
      </div>
      {feedback ? (
        <p className="request-summary__feedback no-print" role="status" aria-live="polite">
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
