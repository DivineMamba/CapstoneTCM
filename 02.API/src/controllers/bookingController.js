import HttpError from '../utils/httpError.js';
import * as Booking from '../models/bookingModel.js';
import * as Patient from '../models/patientModel.js';


// POST - Create new booking - /api/bookings

export async function createBooking(req, res) {

  
   const { id } = req.params;
    const patient = await Patient.getPatientById(id);
    if (!patient) {
      throw new HttpError(404, 'Patient not found');
    }
    res.json(patient);


  const {
    doctorid,
    clinicid,
    booking_date,
    booking_time,
    treatment_type,
  } = req.body || {};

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
    patient_id,
    booking_date,
    booking_time,
    treatment_type,
    location,
    doctor_name
  });

  res.status(201).json({ booking: saved });
}