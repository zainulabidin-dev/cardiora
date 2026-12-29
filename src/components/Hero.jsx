import HeartbeatLine from './HeartbeatLine.jsx';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__blob hero__blob--sage" aria-hidden="true" />
      <div className="hero__blob hero__blob--clay" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__inner">
          <p className="eyebrow">CARDIORA · Premium healthcare concept</p>
          <h1 id="hero-title">
            Care, presented <em>calmly.</em>
          </h1>
          <p className="hero__lead">
            A healthcare website that lowers the heart rate instead of raising it — clear services,
            unhurried language, and an appointment request that takes a minute, not a morning.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#appointment">
              Request an appointment
            </a>
            <a className="btn btn--ghost" href="#services">
              Explore services
            </a>
          </div>
          <p className="hero__note">
            Demo frontend with sample content — not a real clinic, and not medical advice.
          </p>
          <HeartbeatLine className="hero__heartbeat" />
        </div>

        <div className="hero__visual" aria-hidden="true">
          <span className="hero__chip hero__chip--a">Sample services</span>
          <span className="hero__chip hero__chip--b">Demo request — not a booking</span>
          <div className="hero__card" data-tilt>
            <div className="hero__card-mark">
              <svg viewBox="0 0 64 64" focusable="false">
                <path d="M6 34h14l5-12 8 22 5-10h20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2>A calmer first step</h2>
            <p>Browse sample services, read plain-language articles, and try the demo request flow.</p>
            <HeartbeatLine className="hero__card-heartbeat" />
          </div>
        </div>
      </div>
    </section>
  );
}
