export default function SectionHeading({ eyebrow, title, lead, id }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {lead ? <p className="section-heading__lead">{lead}</p> : null}
    </div>
  );
}
