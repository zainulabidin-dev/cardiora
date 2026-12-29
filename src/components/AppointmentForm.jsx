import { useEffect, useMemo, useRef, useState } from 'react';
import { TIME_SLOTS } from '../lib/data.js';
import { LIMITS, toDateString, validateAppointment } from '../lib/validation.js';
import AppointmentSummary from './AppointmentSummary.jsx';

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  serviceId: '',
  doctorId: '',
  date: '',
  time: '',
  message: '',
  consent: false,
};

/**
 * Demo appointment request form.
 * Validates fully, then stores the request ONLY in the visitor's browser via
 * the useDemoRequests hook. It never claims a real booking was made.
 */
export default function AppointmentForm({ services, doctors, preselectedServiceId, onSave, storageError }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null); // saved demo record
  const [submitting, setSubmitting] = useState(false);
  const successRef = useRef(null);
  const firstErrorRef = useRef(null);

  const today = useMemo(() => toDateString(), []);
  const maxDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + LIMITS.maxDaysAhead);
    return toDateString(d);
  }, []);

  useEffect(() => {
    if (preselectedServiceId) {
      setValues((v) => ({ ...v, serviceId: preselectedServiceId }));
      setSubmitted(null);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const validate = (next) =>
    validateAppointment(next, {
      today,
      serviceIds: services.map((s) => s.id),
      doctorIds: doctors.map((d) => d.id),
      timeSlots: TIME_SLOTS,
    });

  const update = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next).errors);
  };

  const blur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values).errors);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { valid, errors: nextErrors, cleaned } = validate(values);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
    if (!valid) {
      // Move focus to the first invalid field for keyboard/screen-reader users.
      const firstField = Object.keys(EMPTY).find((k) => nextErrors[k]);
      document.getElementById(`appt-${firstField}`)?.focus();
      return;
    }
    setSubmitting(true);
    // Brief simulated processing so the pending state is real and visible.
    setTimeout(() => {
      const record = onSave(cleaned);
      setSubmitted(record);
      setSubmitting(false);
      setValues(EMPTY);
      setTouched({});
      setErrors({});
    }, 500);
  };

  const serviceName = (id) => services.find((s) => s.id === id)?.name ?? id;
  const doctorName = (id) => doctors.find((d) => d.id === id)?.name;

  if (submitted) {
    return (
      <div className="form-success" ref={successRef} tabIndex={-1} role="status">
        <p className="badge badge--demo">Demo request saved locally</p>
        <h3>Thank you, {submitted.name.split(' ')[0]} — your demo request is saved.</h3>
        <p>
          <strong>This is not a real booking.</strong> CARDIORA is a demo frontend, so nothing was
          sent to a clinic and no appointment exists. The request below is stored only in this
          browser so you can see the complete flow.
        </p>
        <AppointmentSummary
          record={submitted}
          serviceName={serviceName(submitted.serviceId)}
          doctorName={submitted.doctorId ? doctorName(submitted.doctorId) : undefined}
        />
        {storageError ? <p className="field-error">{storageError}</p> : null}
        <button type="button" className="btn btn--primary" onClick={() => setSubmitted(null)}>
          Make another demo request
        </button>
      </div>
    );
  }

  const HINTS = { phone: 'appt-phone-hint', date: 'appt-date-hint', message: 'appt-message-hint' };
  const fieldProps = (field) => ({
    id: `appt-${field}`,
    'aria-invalid': errors[field] && touched[field] ? true : undefined,
    'aria-describedby':
      [HINTS[field], errors[field] && touched[field] ? `appt-${field}-error` : null]
        .filter(Boolean)
        .join(' ') || undefined,
    onBlur: () => blur(field),
  });

  const ErrorText = ({ field }) =>
    errors[field] && touched[field] ? (
      <p className="field-error" id={`appt-${field}-error`} role="alert">
        {errors[field]}
      </p>
    ) : null;

  const errorCount = Object.keys(errors).filter((k) => touched[k]).length;

  return (
    <form className="appointment-form" onSubmit={handleSubmit} noValidate aria-describedby="appt-form-note">
      <p id="appt-form-note" className="appointment-form__note">
        <span className="badge badge--demo">Demo request</span> This form validates your input and
        saves it in your browser only. It does <strong>not</strong> book a real appointment and
        sends nothing anywhere.
      </p>

      {errorCount > 0 ? (
        <div className="form-error-summary" role="alert" ref={firstErrorRef}>
          <p>
            Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} highlighted below:
          </p>
          <ul>
            {Object.keys(EMPTY)
              .filter((field) => errors[field] && touched[field])
              .map((field) => (
                <li key={field}>
                  <a
                    href={`#appt-${field}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(`appt-${field}`)?.focus();
                    }}
                  >
                    {errors[field]}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      ) : null}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="appt-name">Full name *</label>
          <input
            {...fieldProps('name')}
            type="text"
            autoComplete="name" required aria-required="true" autoCapitalize="words" maxLength={LIMITS.nameMax + 20}
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Zain Ul Abidin"
          />
          <ErrorText field="name" />
        </div>

        <div className="field">
          <label htmlFor="appt-email">Email address *</label>
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email" required aria-required="true" inputMode="email" spellCheck={false}
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="you@example.com"
          />
          <ErrorText field="email" />
        </div>

        <div className="field">
          <label htmlFor="appt-phone">Phone (optional)</label>
          <input
            {...fieldProps('phone')}
            type="tel"
            autoComplete="tel" inputMode="tel" aria-describedby={fieldProps('phone')['aria-describedby']}
            value={values.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="+92 300 0000000"
          />
          <p className="field-hint" id="appt-phone-hint">Optional. 7–15 digits, optional leading +.</p>
          <ErrorText field="phone" />
        </div>

        <div className="field">
          <label htmlFor="appt-serviceId">Service *</label>
          <select
            {...fieldProps('serviceId')}
            value={values.serviceId}
            required
            aria-required="true"
            onChange={(e) => update('serviceId', e.target.value)}
          >
            <option value="">Choose a sample service…</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <ErrorText field="serviceId" />
        </div>

        <div className="field">
          <label htmlFor="appt-doctorId">Preferred doctor (sample profiles)</label>
          <select
            {...fieldProps('doctorId')}
            value={values.doctorId}
            onChange={(e) => update('doctorId', e.target.value)}
          >
            <option value="">No preference</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.role}
              </option>
            ))}
          </select>
          <ErrorText field="doctorId" />
        </div>

        <div className="field">
          <label htmlFor="appt-date">Preferred date *</label>
          <input
            {...fieldProps('date')}
            type="date"
            min={today}
            max={maxDate}
            value={values.date}
            required
            aria-required="true"
            onChange={(e) => update('date', e.target.value)}
          />
          <p className="field-hint" id="appt-date-hint">Today or within the next {LIMITS.maxDaysAhead} days (demo).</p>
          <ErrorText field="date" />
        </div>

        <div className="field">
          <label htmlFor="appt-time">Preferred time *</label>
          <select {...fieldProps('time')} required aria-required="true" value={values.time} onChange={(e) => update('time', e.target.value)}>
            <option value="">Choose a time…</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          <ErrorText field="time" />
        </div>

        <div className="field field--wide">
          <label htmlFor="appt-message">
            Anything we should know? (optional, {values.message.length}/{LIMITS.messageMax})
          </label>
          <textarea
            {...fieldProps('message')}
            rows={4}
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="General context only — please do not share sensitive medical details in this demo."
          />
          <p className="field-hint" id="appt-message-hint">
            Optional, {values.message.length}/{LIMITS.messageMax} characters. No sensitive medical details.
          </p>
          <ErrorText field="message" />
        </div>
      </div>

      <div className="field field--consent">
        <label className="checkbox-label" htmlFor="appt-consent">
          <input
            {...fieldProps('consent')}
            type="checkbox"
            required
            aria-required="true"
            checked={values.consent}
            onChange={(e) => update('consent', e.target.checked)}
          />
          <span>
            I understand this is a <strong>demo request</strong> stored only in my browser — not a
            real booking, and not medical advice. *
          </span>
        </label>
        <ErrorText field="consent" />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn--primary btn--large" disabled={submitting} aria-live="polite">
          {submitting ? 'Saving demo request…' : 'Submit demo request'}
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          disabled={submitting}
          onClick={() => {
            setValues(EMPTY);
            setErrors({});
            setTouched({});
            document.getElementById('appt-name')?.focus();
          }}
        >
          Clear form
        </button>
      </div>
    </form>
  );
}
