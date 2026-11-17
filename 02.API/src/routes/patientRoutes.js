import { Router } from 'express';
//import requireAuth from '../middleware/auth.js';
import {register, listPatients, getPatient} from '../controllers/patientController.js';
import {updatePatient} from '../controllers/patientController.js';

const router = Router();

router.post('/register', register);
//router.post('/login', login);

// Implement the requireAuth middleware to protect routes later
router.get('/', listPatients);
router.get('/:id', getPatient);
router.put('/:id', updatePatient);
//router.delete('/:id', deletePatient);

export default router;