/**
 * Generates a standardized resident username from full name and ward number.
 * Example: ("Arun Kumar", 4) -> "arun.kumar_w04"
 *
 * @param {string} name
 * @param {number|string} wardNumber
 * @returns {string}
 */
export function generateUsername(name, wardNumber) {
  if (!name || wardNumber === undefined || wardNumber === null || wardNumber === '') {
    return '';
  }

  const sanitizedName = String(name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '.');

  if (!sanitizedName) {
    return '';
  }

  const wardNumStr = String(wardNumber).replace(/\D/g, '');
  if (!wardNumStr) {
    return '';
  }

  const paddedWard = wardNumStr.padStart(2, '0');
  return `${sanitizedName}_w${paddedWard}`;
}

/**
 * Validates password against MyWard security policy:
 * - At least 8 characters
 * - At least 1 uppercase letter
 * - At least 1 lowercase letter
 * - At least 1 special character
 *
 * @param {string} password
 * @returns {{ isValid: boolean, checks: { minLength: boolean, hasUpper: boolean, hasLower: boolean, hasSpecial: boolean } }}
 */
export function validatePassword(password = '') {
  const value = String(password);
  const checks = {
    minLength: value.length >= 8,
    hasUpper: /[A-Z]/.test(value),
    hasLower: /[a-z]/.test(value),
    hasSpecial: /[^A-Za-z0-9\s]/.test(value),
  };

  return {
    isValid:
      checks.minLength &&
      checks.hasUpper &&
      checks.hasLower &&
      checks.hasSpecial,
    checks,
  };
}

/**
 * Normalizes and checks VoterID format.
 *
 * @param {string} voterId
 * @returns {string}
 */
export function normalizeVoterId(voterId = '') {
  return String(voterId).trim().toUpperCase().replace(/\s+/g, '');
}

/**
 * Checks whether a normalized VoterID looks valid (alphanumeric, min 6 chars).
 *
 * @param {string} voterId
 * @returns {boolean}
 */
export function isValidVoterIdFormat(voterId = '') {
  const normalized = normalizeVoterId(voterId);
  return /^[A-Z0-9]{6,15}$/.test(normalized);
}

/**
 * Checks whether an Aadhaar number has exactly 12 digits (ignoring spaces).
 *
 * @param {string} aadhaar
 * @returns {boolean}
 */
export function isValidAadhaar(aadhaar = '') {
  const digits = String(aadhaar).replace(/\s+/g, '');
  return /^\d{12}$/.test(digits);
}

/**
 * Checks whether a phone number has 10 digits.
 *
 * @param {string} phone
 * @returns {boolean}
 */
export function isValidPhoneNumber(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  return /^\d{10}$/.test(digits);
}
