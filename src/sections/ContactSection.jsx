import SectionHeading from '../components/SectionHeading.jsx';
import { contact } from '../lib/data.js';

export default function ContactSection() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact · sample details"
          title="Talk to us (in a real version)"
          lead={contact.note}
        />
        <dl className="contact-card">
          <div>
            <dt>Email</dt>
            <dd>{contact.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{contact.phone}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>{contact.address}</dd>
          </div>
          <div>
            <dt>Opening hours</dt>
            <dd>{contact.hours}</dd>
          </div>
        </dl>
        <p className="contact-note">
          In an emergency, always contact your local emergency services — never a website form.
        </p>
      </div>
    </section>
  );
}
