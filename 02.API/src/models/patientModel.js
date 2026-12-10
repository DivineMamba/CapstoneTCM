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

export const getAllPatients = async () => {
    const result = await db.query(`SELECT ${COLUMNS} FROM patient ORDER BY patient_id`);
    return result.rows;
}

export const getPatientById = async (id) => {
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

export const createPatient = async (patient) => {
  const stmtSQL = `INSERT INTO patient (name, email, contact, birth_date)
                   VALUES ($1, $2, $3, $4)
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL,[patient.name, patient.email, patient.contact, patient.birth_date]);
  return result.rows[0];
}


export const updatePatient = async (id, patient) => {
  const stmtSQL = `UPDATE patient SET name = $1, email = $2, contact = $3, birth_date = $4
                   WHERE patient_id = $5
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL, [patient.name, patient.email, patient.contact, patient.birth_date, id]);
  return result.rows[0];
}

