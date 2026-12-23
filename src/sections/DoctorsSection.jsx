import SectionHeading from '../components/SectionHeading.jsx';
import DoctorCard from '../components/DoctorCard.jsx';

export default function DoctorsSection({ doctors }) {
  return (
    <section className="section section--tinted" id="doctors" aria-labelledby="doctors-title">
      <div className="container">
        <SectionHeading
          id="doctors-title"
          eyebrow="Doctors · sample profiles"
          title="Meet the (sample) team"
          lead="These are fictional placeholder profiles showing how clinician cards could look. They are not real people, and there are deliberately no ratings, reviews or patient numbers."
        />
        <div className="card-grid card-grid--doctors">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}
