import HeartbeatLine from './HeartbeatLine.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <HeartbeatLine className="site-footer__heartbeat" />
        <div className="site-footer__grid">
          <div>
            <p className="brand__text brand__text--footer">
              CARDIORA
              <small>Care, presented calmly.</small>
            </p>
            <p>
              A portfolio frontend concept by Zain Ul Abidin, Full-Stack / MERN Stack Developer.
            </p>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#doctors">Doctors (sample profiles)</a></li>
              <li><a href="#articles">Health articles</a></li>
              <li><a href="#appointment">Demo appointment request</a></li>
            </ul>
          </nav>
          <div>
            <h3>Important</h3>
            <p>
              CARDIORA is not a real clinic. Doctor profiles, services and contact details are
              sample/demo content. Nothing here is medical advice, diagnosis or treatment, and the
              appointment form does not make a real booking. For urgent symptoms, contact your
              local emergency services.
            </p>
          </div>
        </div>
        <p className="site-footer__legal">
          © {new Date().getFullYear()} CARDIORA demo · Built with React + Vite · Sample content
          throughout
        </p>
      </div>
    </footer>
  );
}
