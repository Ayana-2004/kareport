// Single source of truth for the enquiry dropdown and field validation,
// imported by both components/EnquiryForm.jsx and app/api/enquiry/route.js.
// Keeping two copies in sync by hand broke email delivery more than once: any
// drift made the API reject real enquiries with a 400 before sending mail.
export const TREATMENT_CATEGORIES = ['Modern medicine and advanced surgery', 'Ayurveda', 'Dentistry', 'Other'];

export function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// Cheap shape check, used by the form only until lib/phone.js has loaded.
export function looksLikePhone(v) {
  return /^[0-9+()\-\s]{7,}$/.test(v);
}

// Hidden field that real visitors never see or fill; bots filling every input do.
export const HONEYPOT_FIELD = 'website';
