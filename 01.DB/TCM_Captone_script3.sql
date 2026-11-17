-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema tcm_database
-- -----------------------------------------------------
DROP SCHEMA IF EXISTS `tcm_database` ;

-- -----------------------------------------------------
-- Schema tcm_database
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `tcm_database` DEFAULT CHARACTER SET utf8 ;
-- -----------------------------------------------------
-- Schema tcm_database_capstone
-- -----------------------------------------------------
-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
DROP SCHEMA IF EXISTS `mydb` ;

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `mydb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci ;
USE `tcm_database` ;

-- -----------------------------------------------------
-- Table `tcm_database`.`employees`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `tcm_database`.`employees` ;

CREATE TABLE IF NOT EXISTS `tcm_database`.`employees` (
  `employeesID` INT NOT NULL,
  `Name` VARCHAR(45) NOT NULL,
  `Email` VARCHAR(45) NOT NULL,
  `Contacts` INT NOT NULL,
  `Profession` VARCHAR(20) NOT NULL,
  `Images` VARCHAR(100) NULL,
  PRIMARY KEY (`employeesID`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `tcm_database`.`patient`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `tcm_database`.`patient` ;

CREATE TABLE IF NOT EXISTS `tcm_database`.`patient` (
  `PatientID` INT NOT NULL,
  `Name` VARCHAR(45) NOT NULL,
  `Email` VARCHAR(45) NOT NULL,
  `password` VARCHAR(20) NOT NULL,
  `contact` INT NOT NULL,
  `Birth_Date` DATE NOT NULL,
  PRIMARY KEY (`PatientID`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `tcm_database`.`booking`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `tcm_database`.`booking` ;

CREATE TABLE IF NOT EXISTS `tcm_database`.`booking` (
  `bookingID` INT NOT NULL,
  `PatientID` INT NOT NULL,
  `Booking_Date` DATE NOT NULL,
  `Booking_Time` TIME NOT NULL,
  `Treatment_name` VARCHAR(45) NULL,
  `Location` VARCHAR(45) NULL,
  `medecine` VARCHAR(45) NULL,
  `price` INT NULL,
  PRIMARY KEY (`bookingID`),
  INDEX `fk_booking_Users_idx` (`PatientID` ASC) VISIBLE,
  CONSTRAINT `fk_booking_Users`
    FOREIGN KEY (`PatientID`)
    REFERENCES `tcm_database`.`patient` (`PatientID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `tcm_database`.`Treatment`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `tcm_database`.`Treatment` ;

CREATE TABLE IF NOT EXISTS `tcm_database`.`Treatment` (
  `TreatmentID` VARCHAR(9) NOT NULL,
  `Symptom` VARCHAR(35) NULL,
  PRIMARY KEY (`TreatmentID`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `tcm_database`.`Employees_Qualifications`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `tcm_database`.`Employees_Qualifications` ;

CREATE TABLE IF NOT EXISTS `tcm_database`.`Employees_Qualifications` (
  `employeesID` INT NOT NULL,
  `TreatmentID` VARCHAR(9) NOT NULL,
  PRIMARY KEY (`employeesID`, `TreatmentID`),
  INDEX `fk_employees_has_Treatment_Treatment1_idx` (`TreatmentID` ASC) VISIBLE,
  INDEX `fk_employees_has_Treatment_employees1_idx` (`employeesID` ASC) VISIBLE,
  CONSTRAINT `fk_employees_has_Treatment_employees1`
    FOREIGN KEY (`employeesID`)
    REFERENCES `tcm_database`.`employees` (`employeesID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_employees_has_Treatment_Treatment1`
    FOREIGN KEY (`TreatmentID`)
    REFERENCES `tcm_database`.`Treatment` (`TreatmentID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `tcm_database`.`employees_has_booking`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `tcm_database`.`employees_has_booking` ;

CREATE TABLE IF NOT EXISTS `tcm_database`.`employees_has_booking` (
  `employeesID` INT NOT NULL,
  `bookingID` INT NOT NULL,
  PRIMARY KEY (`employeesID`, `bookingID`),
  INDEX `fk_employees_has_booking_booking1_idx` (`bookingID` ASC) VISIBLE,
  INDEX `fk_employees_has_booking_employees1_idx` (`employeesID` ASC) VISIBLE,
  CONSTRAINT `fk_employees_has_booking_employees1`
    FOREIGN KEY (`employeesID`)
    REFERENCES `tcm_database`.`employees` (`employeesID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_employees_has_booking_booking1`
    FOREIGN KEY (`bookingID`)
    REFERENCES `tcm_database`.`booking` (`bookingID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `mydb`.`clinic`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`clinic` ;

CREATE TABLE IF NOT EXISTS `mydb`.`clinic` (
  `clinicID` INT NOT NULL,
  `clinic_name` VARCHAR(45) NOT NULL,
  `location` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`clinicID`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `tcm_database`.`employees_has_clinic`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `tcm_database`.`employees_has_clinic` ;

CREATE TABLE IF NOT EXISTS `tcm_database`.`employees_has_clinic` (
  `employeesID` INT NOT NULL,
  `clinicID` INT NOT NULL,
  `Dates` DATE NOT NULL,
  PRIMARY KEY (`employeesID`, `clinicID`, `Dates`),
  INDEX `fk_employees_has_clinic_clinic1_idx` (`clinicID` ASC) VISIBLE,
  INDEX `fk_employees_has_clinic_employees1_idx` (`employeesID` ASC) VISIBLE,
  CONSTRAINT `fk_employees_has_clinic_employees1`
    FOREIGN KEY (`employeesID`)
    REFERENCES `tcm_database`.`employees` (`employeesID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_employees_has_clinic_clinic1`
    FOREIGN KEY (`clinicID`)
    REFERENCES `mydb`.`clinic` (`clinicID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;

USE `mydb` ;

-- -----------------------------------------------------
-- Table `mydb`.`medecine`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`medecine` ;

CREATE TABLE IF NOT EXISTS `mydb`.`medecine` (
  `medecineID` INT NOT NULL,
  `clinicID` INT NOT NULL,
  `medecine` VARCHAR(45) NOT NULL,
  `stocks` INT NOT NULL,
  PRIMARY KEY (`medecineID`),
  INDEX `fk_medecine_clinic_idx` (`clinicID` ASC) VISIBLE,
  CONSTRAINT `fk_medecine_clinic`
    FOREIGN KEY (`clinicID`)
    REFERENCES `mydb`.`clinic` (`clinicID`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;

-- -----------------------------------------------------
-- Data for table `tcm_database`.`employees`
-- -----------------------------------------------------
START TRANSACTION;
USE `tcm_database`;
INSERT INTO `tcm_database`.`employees` (`employeesID`, `Name`, `Email`, `Contacts`, `Profession`, `Images`) VALUES (12212, 'Eric', 'Eric12@gmail.com', 99377241, 'Doctor', NULL);
INSERT INTO `tcm_database`.`employees` (`employeesID`, `Name`, `Email`, `Contacts`, `Profession`, `Images`) VALUES (31245, 'Hanna', 'Hanna@gmail.com', 98778643, 'Doctor', NULL);
INSERT INTO `tcm_database`.`employees` (`employeesID`, `Name`, `Email`, `Contacts`, `Profession`, `Images`) VALUES (99999, 'harick', 'harick@gmail.com', 98765678, 'Doctor', NULL);
INSERT INTO `tcm_database`.`employees` (`employeesID`, `Name`, `Email`, `Contacts`, `Profession`, `Images`) VALUES (66778, 'adam', 'adam@gmail.com', 98767754, 'admin', NULL);

COMMIT;


-- -----------------------------------------------------
-- Data for table `tcm_database`.`patient`
-- -----------------------------------------------------
START TRANSACTION;
USE `tcm_database`;
INSERT INTO `tcm_database`.`patient` (`PatientID`, `Name`, `Email`, `password`, `contact`, `Birth_Date`) VALUES (000001, 'jack', 'jack@gmail.com', '123456', 99977788, '2001-08-08');
INSERT INTO `tcm_database`.`patient` (`PatientID`, `Name`, `Email`, `password`, `contact`, `Birth_Date`) VALUES (000002, 'ron', 'ron@gmail.com', '234325', 98765454, '1991-06-27');
INSERT INTO `tcm_database`.`patient` (`PatientID`, `Name`, `Email`, `password`, `contact`, `Birth_Date`) VALUES (000003, 'rick', 'rick@gmail.com', '576478', 98765478, '1986-02-12');

COMMIT;


-- -----------------------------------------------------
-- Data for table `tcm_database`.`booking`
-- -----------------------------------------------------
START TRANSACTION;
USE `tcm_database`;
INSERT INTO `tcm_database`.`booking` (`bookingID`, `PatientID`, `Booking_Date`, `Booking_Time`, `Treatment_name`, `Location`, `medecine`, `price`) VALUES (0001, 000001, '2026-07-12', '09:00:00', 'Acne', 'Woods Square ', NULL, NULL);
INSERT INTO `tcm_database`.`booking` (`bookingID`, `PatientID`, `Booking_Date`, `Booking_Time`, `Treatment_name`, `Location`, `medecine`, `price`) VALUES (0002, 000001, '2026-08-12', '09:00:00', 'Asthma', 'Woods Square ', NULL, NULL);
INSERT INTO `tcm_database`.`booking` (`bookingID`, `PatientID`, `Booking_Date`, `Booking_Time`, `Treatment_name`, `Location`, `medecine`, `price`) VALUES (0003, 000002, '2026-07-12', '10:00:00', 'Hair Loss Management', 'Woods Square ', NULL, NULL);
INSERT INTO `tcm_database`.`booking` (`bookingID`, `PatientID`, `Booking_Date`, `Booking_Time`, `Treatment_name`, `Location`, `medecine`, `price`) VALUES (0004, 000003, '2026-08-12', '11:00:00', 'Weight Management', 'Woods Square ', NULL, NULL);

COMMIT;


-- -----------------------------------------------------
-- Data for table `tcm_database`.`Treatment`
-- -----------------------------------------------------
START TRANSACTION;
USE `tcm_database`;
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b111', 'Auriculotherapy');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b112', 'Weight Management');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b113', 'Facial Acupunture');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b114', 'Hair Loss Management');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b115', 'Heart Disease');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b116', 'Hypertension');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b117', 'Vertigo');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b118', 'Acne');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b119', 'Eczema');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b120', 'Shingles');
INSERT INTO `tcm_database`.`Treatment` (`TreatmentID`, `Symptom`) VALUES ('b121', 'Asthma');

COMMIT;


-- -----------------------------------------------------
-- Data for table `tcm_database`.`Employees_Qualifications`
-- -----------------------------------------------------
START TRANSACTION;
USE `tcm_database`;
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (12212, 'b114');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (12212, 'b115');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (12212, 'b112');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (12212, 'b116');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (12212, 'b117');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (31245, 'b117');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (31245, 'b112');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (31245, 'b113');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (31245, 'b114');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (31245, 'b118');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (31245, 'b119');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (12212, 'b121');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b111');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b112');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b113');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b114');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b115');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b116');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b117');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b118');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b119');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b120');
INSERT INTO `tcm_database`.`Employees_Qualifications` (`employeesID`, `TreatmentID`) VALUES (99999, 'b121');

COMMIT;


-- -----------------------------------------------------
-- Data for table `tcm_database`.`employees_has_booking`
-- -----------------------------------------------------
START TRANSACTION;
USE `tcm_database`;
INSERT INTO `tcm_database`.`employees_has_booking` (`employeesID`, `bookingID`) VALUES (31245, 0001);
INSERT INTO `tcm_database`.`employees_has_booking` (`employeesID`, `bookingID`) VALUES (12212, 0002);
INSERT INTO `tcm_database`.`employees_has_booking` (`employeesID`, `bookingID`) VALUES (12212, 0003);
INSERT INTO `tcm_database`.`employees_has_booking` (`employeesID`, `bookingID`) VALUES (31245, 0004);

COMMIT;


-- -----------------------------------------------------
-- Data for table `mydb`.`clinic`
-- -----------------------------------------------------
START TRANSACTION;
USE `mydb`;
INSERT INTO `mydb`.`clinic` (`clinicID`, `clinic_name`, `location`) VALUES (666666, 'Harmony Medical Hall', 'Wood Square');

COMMIT;


-- -----------------------------------------------------
-- Data for table `tcm_database`.`employees_has_clinic`
-- -----------------------------------------------------
START TRANSACTION;
USE `tcm_database`;
INSERT INTO `tcm_database`.`employees_has_clinic` (`employeesID`, `clinicID`, `Dates`) VALUES (12212, 666666, '2026-07-12');
INSERT INTO `tcm_database`.`employees_has_clinic` (`employeesID`, `clinicID`, `Dates`) VALUES (12212, 666666, '2026-08-12');
INSERT INTO `tcm_database`.`employees_has_clinic` (`employeesID`, `clinicID`, `Dates`) VALUES (31245, 666666, '2026-07-12');
INSERT INTO `tcm_database`.`employees_has_clinic` (`employeesID`, `clinicID`, `Dates`) VALUES (31245, 666666, '2026-08-12');
INSERT INTO `tcm_database`.`employees_has_clinic` (`employeesID`, `clinicID`, `Dates`) VALUES (99999, 666666, '2026-08-22');

COMMIT;


-- -----------------------------------------------------
-- Data for table `mydb`.`medecine`
-- -----------------------------------------------------
START TRANSACTION;
USE `mydb`;
INSERT INTO `mydb`.`medecine` (`medecineID`, `clinicID`, `medecine`, `stocks`) VALUES (3455876, 666666, 'herbs', 200);

COMMIT;

