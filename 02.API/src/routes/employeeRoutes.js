import { Router } from 'express';
//import requireAuth from '../middleware/auth.js';
import {listEmployees} from '../controllers/employeeController.js';

const router = Router();

router.get('/', listEmployees);

export default router;
