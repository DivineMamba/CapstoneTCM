import { Router } from 'express';
//import requireAuth from '../middleware/auth.js';
import {listEmployees, getEmployee, updateEmployee} from '../controllers/employeeController.js';

const router = Router();

router.get('/', listEmployees);
router.get('/:id', getEmployee);
router.put('/:id', updateEmployee);

export default router;
