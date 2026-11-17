export function isText(value, maxLength) {
  return typeof value === 'string' && value.trim() !== '' && value.length <= maxLength;
}

export function isEmail(value) {
  return isText(value, 45) && /^\S+@\S+\.\S+$/.test(value);
}

export function isDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value); // e.g. 1990-05-17
}

export function isTime(value) {
  return typeof value === 'string' && /^\d{2}:\d{2}(:\d{2})?$/.test(value); // e.g. 14:30 or 14:30:00
}

export function isStrongPassword(value){
  return (
    typeof value === 'string' && 
    value.length >= 8 && 
    value.length <= 72 && 
    /[A-Za-z]/.test(value) && 
    /\d/.test(value)
  );
}

export function checkPatientRegistration(patient) {
  // const patient = { name, email, contact, birth_date };
  const errors = [];
  if (!isText(patient.name, 100)) errors.push('name must be at most 100 characters');
  if (!isEmail(patient.email)) errors.push('email is not valid');
  if (!isDate(patient.birth_date)) errors.push('dateOfBirth must be in YYYY-MM-DD format');
  if (!Number.isInteger(patient.contact)) errors.push('contact must be a whole number');
  return errors;
}