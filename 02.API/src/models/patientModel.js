import db from '../db/db.js';

const COLUMNS = 'patientid, name, email, contact, birth_date';

// Return true if patient with the email exists and is not the patient with id `exceptId` (if provided)
export async function emailInUse(email, exceptId = 0) {
  const result = await db.query(
    'SELECT patientid FROM patient WHERE email = $1 AND patientid <> $2',
    [email, exceptId],
  );
  return result.rows.length > 0;
}

export async function getAllPatients() {
    const result = await db.query(`SELECT ${COLUMNS} FROM patient ORDER BY patientid`);
    return result.rows;
}

export async function getPatientById(id) {
  const result = await db.query(`SELECT ${COLUMNS} FROM patient WHERE patientid = $1`, [id]);
  return result.rows[0];
}

export async function createPatient(patient, passwordHash) {
  const stmtSQL = `INSERT INTO patient (name, email, password, contact, birth_date)
                   VALUES ($1, $2, $3, $4, $5)
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL,[patient.name, patient.email, passwordHash, patient.contact, patient.birth_date]);
  return result.rows[0];
  res.status(201).json({ patient: saved}); // token: makeToken(saved.patientid) later 
}

export async function updatePatient(id, patient){
  const stmtSQL = `UPDATE patient SET name = $1, email = $2, contact = $3, birth_date = $4
                   WHERE patientid = $5
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL, [patient.name, patient.email, patient.contact, patient.birth_date, id]);
  return result.rows[0];
}