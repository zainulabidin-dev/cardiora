import HeartbeatLine from './HeartbeatLine.jsx';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__blob hero__blob--sage" aria-hidden="true" />
      <div className="hero__blob hero__blob--clay" aria-hidden="true" />
      <div className="container hero__inner">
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
    </section>
  );
}
