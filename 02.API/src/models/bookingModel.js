import db from '../db/db.js';




// checkDoctorAvailability function to check if a doctor is available at a specific clinic on a specific date
export const checkDoctorAvailability = async (
  doctorId,
  clinicId,
  date
) => {  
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

export const createBooking = async (id,booking) => {
  const stmtSQL = `INSERT INTO booking (patient_id,
      booking_date,
      booking_time,
      location,
      doctor_name,
      treatment_type)
                   VALUES ($1, $2, $3, $4, $5, $6)
                   RETURNING ${COLUMNS}`;
  const result = await db.query(stmtSQL, [booking.patient_id,
    booking.booking_date, booking.booking_time, booking.location, booking.doctor_name, booking.treatment_type,]);
  return result.rows[0];
}
