// Pure helpers for demo appointment requests kept in the visitor's browser.
// The React hook (useDemoRequests) owns the actual localStorage access;
// everything here is side-effect free and unit-tested in tests/storage.test.js.

export const STORAGE_KEY = 'cardiora.demoRequests.v1';

/** Build the record saved for a successful demo request. */
export function createRequestRecord(cleaned, { now = new Date(), id } = {}) {
  const reference = id ?? `DEMO-${now.getTime().toString(36).toUpperCase()}`;
  return {
    reference,
    demo: true,
    createdAt: now.toISOString(),
    name: cleaned.name,
    email: cleaned.email,
    phone: cleaned.phone || '',
    serviceId: cleaned.serviceId,
    doctorId: cleaned.doctorId || '',
    date: cleaned.date,
    time: cleaned.time,
    message: cleaned.message || '',
  };
}

function isRequestRecord(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.reference === 'string' &&
    typeof value.serviceId === 'string' &&
    typeof value.date === 'string' &&
    typeof value.time === 'string'
  );
}

/** Parse stored JSON defensively: corrupt data yields an empty list, never a crash. */
export function parseRequests(json) {
  if (!json) return [];
  try {
    const parsed = JSON.parse(json);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRequestRecord);
  } catch {
    return [];
  }
}

export function serializeRequests(requests) {
  return JSON.stringify(Array.isArray(requests) ? requests.filter(isRequestRecord) : []);
}

/** Newest first, capped so local storage never grows without bound. */
export function addRequest(requests, record, cap = 20) {
  return [record, ...(Array.isArray(requests) ? requests : [])].slice(0, cap);
}
