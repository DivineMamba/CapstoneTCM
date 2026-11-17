## supabase schema

-- 1. Drop tables if they exist (in reverse dependency order with CASCADE)
DROP TABLE IF EXISTS public.payment CASCADE;
DROP TABLE IF EXISTS public.prescription CASCADE;
DROP TABLE IF EXISTS public.employees_has_booking CASCADE;
DROP TABLE IF EXISTS public.employees_has_clinic CASCADE;
DROP TABLE IF EXISTS public.medicine CASCADE;
DROP TABLE IF EXISTS public.employees_qualifications CASCADE;
DROP TABLE IF EXISTS public.booking CASCADE;
DROP TABLE IF EXISTS public.treatment CASCADE;
DROP TABLE IF EXISTS public.clinic CASCADE;
DROP TABLE IF EXISTS public.patient CASCADE;
DROP TABLE IF EXISTS public.employees CASCADE;

-- 2. Create tables in correct dependency order

CREATE TABLE public.employees (
  employees_id integer NOT NULL,
  name character varying NOT NULL,
  email character varying NOT NULL,
  contacts character varying NOT NULL,
  profession character varying NOT NULL,
  images character varying,
  CONSTRAINT employees_pkey PRIMARY KEY (employees_id)
);

CREATE TABLE public.patient (
  patient_id integer NOT NULL,
  name character varying NOT NULL,
  email character varying NOT NULL,
  contact character varying NOT NULL,
  birth_date date NOT NULL,
  CONSTRAINT patient_pkey PRIMARY KEY (patient_id)
);

CREATE TABLE public.clinic (
  clinic_id integer NOT NULL,
  clinic_name character varying NOT NULL,
  location character varying NOT NULL,
  CONSTRAINT clinic_pkey PRIMARY KEY (clinic_id)
);

CREATE TABLE public.treatment (
  treatment_id character varying NOT NULL,
  symptom character varying,
  CONSTRAINT treatment_pkey PRIMARY KEY (treatment_id)
);

CREATE TABLE public.booking (
  booking_id integer NOT NULL,
  patient_id integer NOT NULL,
  booking_date date NOT NULL,
  booking_time time without time zone NOT NULL,
  treatment_name character varying,
  location character varying,
  CONSTRAINT booking_pkey PRIMARY KEY (booking_id),
  CONSTRAINT fk_booking_patient FOREIGN KEY (patient_id) REFERENCES public.patient(patient_id)
);

CREATE TABLE public.employees_qualifications (
  employees_id integer NOT NULL,
  treatment_id character varying NOT NULL,
  CONSTRAINT employees_qualifications_pkey PRIMARY KEY (employees_id, treatment_id),
  CONSTRAINT fk_qualifications_employee FOREIGN KEY (employees_id) REFERENCES public.employees(employees_id),
  CONSTRAINT fk_qualifications_treatment FOREIGN KEY (treatment_id) REFERENCES public.treatment(treatment_id)
);

CREATE TABLE public.employees_has_clinic (
  employees_id integer NOT NULL,
  clinic_id integer NOT NULL,
  dates date NOT NULL,
  CONSTRAINT employees_has_clinic_pkey PRIMARY KEY (employees_id, clinic_id, dates),
  CONSTRAINT fk_employee_clinic_clinic FOREIGN KEY (clinic_id) REFERENCES public.clinic(clinic_id),
  CONSTRAINT fk_employee_clinic_employee FOREIGN KEY (employees_id) REFERENCES public.employees(employees_id)
);

CREATE TABLE public.medicine (
  medicine_id integer NOT NULL,
  clinic_id integer NOT NULL,
  stocks integer NOT NULL,
  price integer,
  medicine character varying,
  CONSTRAINT medicine_pkey PRIMARY KEY (medicine_id),
  CONSTRAINT fk_medicine_clinic FOREIGN KEY (clinic_id) REFERENCES public.clinic(clinic_id)
);

CREATE TABLE public.employees_has_booking (
  employees_id integer NOT NULL,
  booking_id integer NOT NULL,
  CONSTRAINT employees_has_booking_pkey PRIMARY KEY (employees_id, booking_id),
  CONSTRAINT fk_employee_booking_employee FOREIGN KEY (employees_id) REFERENCES public.employees(employees_id),
  CONSTRAINT fk_employee_booking_booking FOREIGN KEY (booking_id) REFERENCES public.booking(booking_id)
);

CREATE TABLE public.prescription (
  prescription_id integer GENERATED ALWAYS AS IDENTITY NOT NULL,
  medicine character varying NOT NULL DEFAULT ''::character varying,
  amount integer NOT NULL,
  booking_id integer NOT NULL UNIQUE,
  CONSTRAINT prescription_pkey PRIMARY KEY (prescription_id),
  CONSTRAINT prescription_booking_id_fkey FOREIGN KEY (booking_id) REFERENCES public.booking(booking_id)
);

CREATE TABLE public.payment (
  payment_id integer GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  price integer NOT NULL,
  prescription_id integer NOT NULL,
  CONSTRAINT payment_pkey PRIMARY KEY (payment_id),
  CONSTRAINT payment_prescription_id_fkey FOREIGN KEY (prescription_id) REFERENCES public.prescription(prescription_id)
);

## Set table identity number
-- To reset the identity number to a number
ALTER TABLE public.patient
  ALTER COLUMN patient_id RESTART WITH 4;
  
INSERT INTO patient (name, email, contact, birth_date)
VALUES ('Jenny Tan', 'jenny.tan@email.com', 90000000, '1980-01-01')
RETURNING (name, email, contact, birth_date)