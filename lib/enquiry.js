// Single source of truth for the enquiry dropdown, imported by both
// components/EnquiryForm.jsx and app/api/enquiry/route.js. Keeping two copies
// in sync by hand broke email delivery more than once: any drift made the API
// reject every enquiry in that category with a 400 before sending mail.
export const TREATMENT_CATEGORIES = ['Modern medicine and advanced surgery', 'Ayurveda', 'Dentistry', 'Other'];
