const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[a-zA-Z0-9_]{3,50}$/;

export const isEmail = (v) => typeof v === 'string' && v.length <= 255 && EMAIL_RE.test(v);
export const isUsername = (v) => typeof v === 'string' && USERNAME_RE.test(v);
// At least 8 chars with one letter and one digit.
export const isStrongPassword = (v) =>
  typeof v === 'string' && v.length >= 8 && v.length <= 72 && /[A-Za-z]/.test(v) && /\d/.test(v);
export const isFullName = (v) => typeof v === 'string' && v.trim().length <= 100;

export function validateRegistration({ username, email, password, fullName }) {
  const errors = [];
  if (!isUsername(username)) errors.push('username must be 3-50 characters: letters, digits or _');
  if (!isEmail(email)) errors.push('email is not valid');
  if (!isStrongPassword(password)) errors.push('password must be 8-72 characters with at least one letter and one digit');
  if (fullName !== undefined && !isFullName(fullName)) errors.push('fullName must be at most 100 characters');
  return errors;
}

export function validateUpdate({ username, email, fullName, newPassword, currentPassword }) {
  const errors = [];
  if (username !== undefined && !isUsername(username)) errors.push('username must be 3-50 characters: letters, digits or _');
  if (email !== undefined && !isEmail(email)) errors.push('email is not valid');
  if (fullName !== undefined && fullName !== null && !isFullName(fullName)) errors.push('fullName must be at most 100 characters');
  if (newPassword !== undefined && !isStrongPassword(newPassword)) {
    errors.push('newPassword must be 8-72 characters with at least one letter and one digit');
  }
  if ((newPassword !== undefined || email !== undefined) && typeof currentPassword !== 'string') {
    errors.push('currentPassword is required to change email or password');
  }
  return errors;
}
