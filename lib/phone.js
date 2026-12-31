import { isValidPhoneNumber } from 'libphonenumber-js/max';

// Real number-plan validation, not just "7+ digits": rejects junk like
// 11824127181 that bots submit. Numbers without a country code are read as
// Indian, so a local "98765 43210" still passes. The /max metadata is needed;
// the smaller /min build only checks length and lets those junk numbers through.
// Kept out of lib/enquiry.js because the metadata is ~50 kB: the API imports it
// directly, the form lazy-loads it after first paint.
export function isValidPhone(v) {
  return isValidPhoneNumber(v, 'IN');
}
