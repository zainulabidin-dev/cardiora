export default function DoctorCard({ doctor }) {
  return (
    <article className="card doctor-card" data-tilt>
      <div className="doctor-card__avatar" aria-hidden="true">
        {doctor.initials}
      </div>
      <p className="badge badge--sample">Sample / demo profile</p>
      <h3>{doctor.name}</h3>
      <p className="doctor-card__role">{doctor.role}</p>
      <p>{doctor.focus}</p>
      <p className="card__meta">Languages: {doctor.languages}</p>
    </article>
  );
}
