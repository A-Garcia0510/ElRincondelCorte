import express from 'express';
import {
  createAppointment,
  getAppointments,
  getAppointment,
  updateAppointment,
  deleteAppointment,
  getAvailableSlots
} from '../controllers/appointmentController';
import { auth } from '../utils/auth';

const router = express.Router();

// Rutas de citas
router.get('/', auth, getAppointments);
router.get('/:id', auth, getAppointment);
router.post('/', auth, createAppointment);
router.put('/:id', auth, updateAppointment);
router.delete('/:id', auth, deleteAppointment);

// Ruta para obtener horarios disponibles
router.get('/business/:businessId/available-slots', getAvailableSlots);

export default router;