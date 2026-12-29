import { useEffect, useState } from 'react';

export default function FaqAccordion({ faqs }) {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  // When search filters the open item out, open the first visible answer.
  useEffect(() => {
    if (faqs.length && !faqs.some((f) => f.id === openId)) setOpenId(faqs[0].id);
  }, [faqs, openId]);

  return (
    <div className="faq">
      {faqs.map((faq) => {
        const open = openId === faq.id;
        return (
          <div className={`faq__item ${open ? 'is-open' : ''}`} key={faq.id}>
            <h3>
              <button
                type="button"
                className="faq__button"
                aria-expanded={open}
                aria-controls={`${faq.id}-panel`}
                id={`${faq.id}-button`}
                onClick={() => setOpenId(open ? null : faq.id)}
              >
                <span>{faq.question}</span>
                <span className="faq__icon" aria-hidden="true">
                  {open ? '−' : '+'}
                </span>
              </button>
            </h3>
            <div
              className="faq__panel"
              id={`${faq.id}-panel`}
              role="region"
              aria-labelledby={`${faq.id}-button`}
              hidden={!open}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
