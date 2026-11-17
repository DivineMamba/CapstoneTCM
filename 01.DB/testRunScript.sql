## Finding appoint for users 
SELECT patient.Name,
booking.Booking_Date,booking.Booking_Time,booking.Location,booking.Treatment_name,
employees.Name,employees.Profession
FROM patient
INNER JOIN booking ON booking.PatientID = patient.PatientID
INNER JOIN employees_has_booking AS ehb ON ehb.bookingID = booking.bookingID
INNER JOIN employees ON employees.employeesID = ehb.employeesID
WHERE patient.Name ="ron";

## Checking for doctors qualifications
SELECT employees.Name,
treatment.Symptom
FROM employees
INNER JOIN employees_qualifications AS eq ON eq.employeesID = employees.employeesID
INNER JOIN treatment ON treatment.TreatmentID = eq.TreatmentID
WHERE treatment.Symptom ="Heart Disease";

## checking for doctor who are free on available dates with qualifications
SELECT employees.Name,
clinic.clinic_name,clinic.location
FROM employees
INNER JOIN employees_has_clinic AS ehc ON ehc.employeesID = employees.employeesID
INNER JOIN clinic ON clinic.clinicID = ehc.clinicID
INNER JOIN employees_qualifications AS eq ON eq.employeesID = employees.employeesID
INNER JOIN treatment ON treatment.TreatmentID = eq.TreatmentID
WHERE ehc.Dates ='2026-07-12' and treatment.symptom = "Heart Disease";