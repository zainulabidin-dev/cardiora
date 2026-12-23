import SectionHeading from '../components/SectionHeading.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';

export default function FaqSection({ faqs }) {
  return (
    <section className="section section--tinted" id="faq" aria-labelledby="faq-title">
      <div className="container container--narrow">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Honest answers, up front"
          lead="What this demo is, what it is not, and what happens to anything you type here."
        />
        <FaqAccordion faqs={faqs} />
      </div>
    </section>
  );
}
