// Pure validation for the CARDIORA demo appointment request form.
// No DOM, no storage — unit-tested in tests/validation.test.js.

export const LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  phoneDigitsMin: 7,
  phoneDigitsMax: 15, // E.164 maximum
  messageMax: 500,
  maxDaysAhead: 90,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Permissive international phone: optional +, digits, spaces, dashes, parens.
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{6,19}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidEmail(value) {
  const email = String(value ?? '').trim();
  if (!email || email.length > LIMITS.emailMax || email.includes('..')) return false;
  if (!EMAIL_RE.test(email)) return false;
  const [local, domain] = email.split('@');
  if (!local || local.startsWith('.') || local.endsWith('.')) return false;
  // Domain labels must not start/end with a hyphen or be empty.
  return domain.split('.').every((label) => /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label));
}

export function isValidPhone(value) {
  const phone = String(value ?? '').trim();
  if (!PHONE_RE.test(phone)) return false;
  const digits = phone.replace(/\D/g, '').length;
  return digits >= LIMITS.phoneDigitsMin && digits <= LIMITS.phoneDigitsMax;
}

/** Local YYYY-MM-DD for a Date (defaults to now). */
export function toDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parse YYYY-MM-DD as a local date, or return null if it is not a real date. */
export function parseDateString(value) {
  if (!DATE_RE.test(String(value ?? ''))) return null;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return date;
}

/**
 * Validate a demo appointment request.
 * @param {object} values raw form values
 * @param {object} options { today: 'YYYY-MM-DD', serviceIds: string[], doctorIds: string[], timeSlots: string[] }
 * @returns {{ valid: boolean, errors: Record<string,string>, cleaned: object }}
 */
export function validateAppointment(values = {}, options = {}) {
  const todayStr = options.today ?? toDateString();
  const serviceIds = options.serviceIds ?? [];
  const doctorIds = options.doctorIds ?? [];
  const timeSlots = options.timeSlots ?? [];

  const cleaned = {
    name: String(values.name ?? '').trim().replace(/\s+/g, ' '),
    email: String(values.email ?? '').trim().toLowerCase(),
    phone: String(values.phone ?? '').trim(),
    serviceId: String(values.serviceId ?? '').trim(),
    doctorId: String(values.doctorId ?? '').trim(),
    date: String(values.date ?? '').trim(),
    time: String(values.time ?? '').trim(),
    // Strip control characters (keep ordinary whitespace) from free text.
    message: String(values.message ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim(),
    consent: values.consent === true,
  };

  const errors = {};

  if (!cleaned.name) errors.name = 'Please enter your full name.';
  else if (cleaned.name.length < LIMITS.nameMin) errors.name = 'Name looks too short — please enter your full name.';
  else if (cleaned.name.length > LIMITS.nameMax) errors.name = `Name must be ${LIMITS.nameMax} characters or fewer.`;
  else if (!/\p{L}/u.test(cleaned.name)) errors.name = 'Please enter your name using letters.';

  if (!cleaned.email) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(cleaned.email)) errors.email = 'That email address does not look valid.';

  if (cleaned.phone && !isValidPhone(cleaned.phone)) {
    errors.phone = 'That phone number does not look valid. Use digits, spaces and an optional leading +.';
  }

  if (!cleaned.serviceId) errors.serviceId = 'Please choose a service.';
  else if (serviceIds.length && !serviceIds.includes(cleaned.serviceId)) {
    errors.serviceId = 'Please choose a service from the list.';
  }

  if (cleaned.doctorId && doctorIds.length && !doctorIds.includes(cleaned.doctorId)) {
    errors.doctorId = 'Please choose a doctor from the list, or leave it as no preference.';
  }

  if (!cleaned.date) {
    errors.date = 'Please choose a preferred date.';
  } else {
    const parsed = parseDateString(cleaned.date);
    const today = parseDateString(todayStr);
    if (!parsed) errors.date = 'Please enter a valid date.';
    else if (today && parsed < today) errors.date = 'Preferred date cannot be in the past.';
    else if (today) {
      const max = new Date(today);
      max.setDate(max.getDate() + LIMITS.maxDaysAhead);
      if (parsed > max) errors.date = `Please choose a date within the next ${LIMITS.maxDaysAhead} days.`;
    }
  }

  if (!cleaned.time) errors.time = 'Please choose a preferred time.';
  else if (timeSlots.length && !timeSlots.includes(cleaned.time)) {
    errors.time = 'Please choose a time from the list.';
  }

  if (cleaned.message.length > LIMITS.messageMax) {
    errors.message = `Message must be ${LIMITS.messageMax} characters or fewer (currently ${cleaned.message.length}).`;
  }

  if (!cleaned.consent) {
    errors.consent = 'Please confirm you understand this is a demo request, not a real booking.';
  }

  return { valid: Object.keys(errors).length === 0, errors, cleaned };
}
