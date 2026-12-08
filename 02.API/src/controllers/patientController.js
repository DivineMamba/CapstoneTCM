import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import HttpError from '../utils/httpError.js';
import { checkPatientRegistration, isStrongPassword } from '../utils/validators.js';
import * as Patient from '../models/patientModel.js';

// #region POST methods
// POST - Register new patient - /api/patients/register
/* export async function register(req, res) {
  const {name, email, password, contact, birth_date} = req.body || {};
  const patient = { name, email, contact, birth_date };

  const errors = checkPatientRegistration(patient);
  if (!isStrongPassword(password)) errors.push('password must be 8-72 characters with at least one letter and one number');
  if (errors.length) throw new HttpError(400, 'Validation failed', errors);

  patient.email = patient.email.toLowerCase();
  if (await Patient.emailInUse(patient.email)) {
    throw new HttpError(409, 'That email is already in use');
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const saved = await Patient.createPatient(patient, passwordHash);
  res.status(201).json({ patient: saved }); // token: makeToken(saved.patientid) to implement later
} */


export async function createPatient(req, res) {
  const {name, email, contact, birth_date} = req.body || {};
  const patient = { name, email, contact, birth_date };

  patient.email = patient.email.toLowerCase();
  if (await Patient.emailInUse(patient.email)) {
    throw new HttpError(409, 'That email is already in use');
  }
  const result = await Patient.createPatient(patient);
  res.status(201).json({ patient: result }); // token: makeToken(result.patientid) to implement later
}

// #endregion

// #region PUT methods
// PUT - Update patient - /api/patients/:id
export async function updatePatient(req, res) {
  const { id } = req.params;
  const { name, email, contact, birth_date } = req.body || {};
  const patient = { name, email, contact, birth_date };

  patient.email = patient.email.toLowerCase();
  if (await Patient.emailInUse(patient.email, id)) {
    throw new HttpError(409, 'That email is already in use');
  }
  const results = await Patient.updatePatient(id, patient);
  if (!results) {
    res.status(404).json({ error: 'Patient not found' });
  } else {
    res.status(200).json({ patient: results });
  }
}
// #endregion

// #region GET methods
// GET - all patients - /api/patients
export async function listPatients(req, res) {
  const patients = await Patient.getAllPatients();
  res.json(patients);
}

// GET - single patient by id - /api/patients/:id
export async function getPatient(req, res){
  const { id } = req.params;
  const patient = await Patient.getPatientById(id);
  if (!patient) {
    throw new HttpError(404, 'Patient not found');
  }
  res.json(patient);
}
// #endregion


// POST - Create new booking - /api/bookings

export async function createBooking(req, res) {

  const patientid = req.user.patientid;

  const {
    doctorid,
    clinicid,
    booking_date,
    booking_time,
    treatment_type,
    location,
    doctor_name
  } = req.body;

  // Check doctor's schedule
  const isAvailable = await Booking.checkDoctorAvailability(
    doctorid,
    clinicid,
    booking_date
  );

  if (!isAvailable) {
    throw new HttpError(400, 'Doctor is not available on this date');
  }

  // Create booking
  const saved = await Booking.createBooking({
    patientid,
    booking_date,
    booking_time,
    treatment_type,
    location,
    doctor_name
  });

  res.status(201).json({ booking: saved });
}