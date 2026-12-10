import { Router } from 'express';
//import requireAuth from '../middleware/auth.js';
import {createBooking} from '../controllers/bookingController.js';

const router = Router();


router.post('/:id', createBooking);    

export default router;