import SectionHeading from '../components/SectionHeading.jsx';
import AppointmentForm from '../components/AppointmentForm.jsx';
import { formatDate, pluralize } from '../lib/format.js';
import AppointmentSummary from '../components/AppointmentSummary.jsx';

export default function AppointmentSection({
  services,
  doctors,
  preselectedServiceId,
  requests,
  onSave,
  onClear,
  storageError,
}) {
  const serviceName = (id) => services.find((s) => s.id === id)?.name ?? id;
  const doctorName = (id) => doctors.find((d) => d.id === id)?.name;

  return (
    <section className="section section--appointment" id="appointment" aria-labelledby="appointment-title">
      <div className="container appointment-layout">
        <div>
          <SectionHeading
            id="appointment-title"
            eyebrow="Appointment · demo request"
            title="Request an appointment, calmly"
            lead="Full validation, clear errors, and an honest success state. Your demo request is stored only in this browser — it is not a real booking and nothing is sent to a clinic."
          />
          <ul className="appointment-points">
            <li>Choose a sample service and a preferred date within the next 90 days.</li>
            <li>Errors appear next to the field they belong to, in plain language.</li>
            <li>Saved demo requests stay on your device, can be printed/copied as a summary, and can be cleared any time.</li>
          </ul>

          {requests.length ? (
            <div className="saved-requests">
              <h3>Your saved demo requests ({pluralize(requests.length, 'request')})</h3>
              <ul>
                {requests.map((r) => (
                  <li key={r.reference}>
                    <details className="saved-request">
                      <summary>
                        <strong>{r.reference}</strong> — {serviceName(r.serviceId)} on{' '}
                        {formatDate(r.date)} at {r.time}{' '}
                        <span className="badge badge--demo">Demo</span>
                      </summary>
                      <AppointmentSummary
                        record={r}
                        serviceName={serviceName(r.serviceId)}
                        doctorName={r.doctorId ? doctorName(r.doctorId) : undefined}
                      />
                    </details>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn--ghost btn--small" onClick={onClear}>
                Clear saved demo requests
              </button>
            </div>
          ) : (
            <p className="saved-requests saved-requests--empty">
              No demo requests saved in this browser yet.
            </p>
          )}
        </div>

        <AppointmentForm
          services={services}
          doctors={doctors}
          preselectedServiceId={preselectedServiceId}
          onSave={onSave}
          storageError={storageError}
        />
      </div>
    </section>
  );
}
