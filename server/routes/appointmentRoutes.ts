import express from 'express';
import { 
  createAppointment, 
  getAppointments, 
  updateAppointmentStatus, 
  deleteAppointment 
} from '../controllers/appointmentController';

const router = express.Router();

// Public route
router.post('/', createAppointment);

// Admin only routes
router.get('/', getAppointments);
router.patch('/:id/status', updateAppointmentStatus);
router.delete('/:id', deleteAppointment);

export default router;
