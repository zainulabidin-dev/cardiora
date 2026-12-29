import { useRef, useState } from 'react';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#articles', label: 'Health articles' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ onHome }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="container site-header__inner">
        <a
          className="brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            onHome();
          }}
          aria-label="CARDIORA — back to top"
        >
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" focusable="false">
              <path d="M6 34h14l5-12 8 22 5-10h20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="brand__text">
            CARDIORA
            <small>Care, presented calmly.</small>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          ref={toggleRef}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <nav id="primary-nav" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a className="btn btn--primary btn--small" href="#appointment" onClick={() => setOpen(false)}>
                Request appointment
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
