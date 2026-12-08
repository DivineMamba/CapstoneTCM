import { Router } from 'express';
//import requireAuth from '../middleware/auth.js';
import {listEmployees, getEmployee, updateEmployee, deleteEmployee} from '../controllers/employeeController.js';

const router = Router();

router.get('/', listEmployees);
router.get('/:id', getEmployee);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);

export default router;
