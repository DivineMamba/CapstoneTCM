import db from '../db/db.js';

const COLUMNS = 'patient_id, name, email, contact, birth_date';

// Return true if patient with the email exists and is not the patient with id `exceptId` (if provided)
export async function emailInUse(email, exceptId = 0) {
  const result = await db.query(
    'SELECT patient_id FROM patient WHERE email = $1 AND patient_id <> $2',
    [email, exceptId],
  );
  return result.rows.length > 0;
}

export async function getAllPatients() {
    const result = await db.query(`SELECT ${COLUMNS} FROM patient ORDER BY patient_id`);
    return result.rows;
}

export async function getPatientById(id) {
  const result = await db.query(`SELECT ${COLUMNS} FROM patient WHERE patient_id = $1`, [id]);
  return result.rows[0];
}

/* REMOVED passwordHash parameter from createPatient function since we are not storing passwords in this version
export async function createPatient(patient, passwordHash) {
  const stmtSQL = `INSERT INTO patient (name, email, password, contact, birth_date)
                   VALUES ($1, $2, $3, $4, $5)
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL,[patient.name, patient.email, passwordHash, patient.contact, patient.birth_date]);
  return result.rows[0];
  res.status(201).json({ patient: saved}); // token: makeToken(saved.patientid) later 
}
*/

export async function createPatient(patient) {
  const stmtSQL = `INSERT INTO patient (name, email, contact, birth_date)
                   VALUES ($1, $2, $3, $4)
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL,[patient.name, patient.email, patient.contact, patient.birth_date]);
  return result.rows[0];
}


export async function updatePatient(id, patient){
  const stmtSQL = `UPDATE patient SET name = $1, email = $2, contact = $3, birth_date = $4
                   WHERE patient_id = $5
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL, [patient.name, patient.email, patient.contact, patient.birth_date, id]);
  return result.rows[0];
}

// checkDoctorAvailability function to check if a doctor is available at a specific clinic on a specific date
export async function checkDoctorAvailability(
  doctorId,
  clinicId,
  date
) {
  const result = await db.query(
    `SELECT *
     FROM employees_has_clinic
     WHERE employees_id = $1
     AND clinic_id = $2
     AND dates = $3`,
    [doctorId, clinicId, date]
  );

  return result.rows.length > 0;
}

export async function createBooking(booking) {
  const stmtSQL = `INSERT INTO booking (patient_id,
      booking_date,
      booking_time,
      location,
      doctor_name,
      treatment_type)
                   VALUES ($1, $2, $3, $4, $5, $6)
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL, [booking.patientid,
    booking.booking_date, booking.booking_time, booking.location, booking.doctor_name, booking.treatment_type,]);
  return result.rows[0];
}
