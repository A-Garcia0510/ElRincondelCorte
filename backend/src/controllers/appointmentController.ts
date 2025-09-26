import { Response } from 'express';
import Appointment from '../models/Appointment';
import Business from '../models/Business';
import { AuthRequest } from '../utils/auth';

// Obtener citas del usuario
export const getAppointments = async (req: AuthRequest, res: Response) => {
  try {
    const appointments = await Appointment.find({ client: req.user.userId })
      .populate('business', 'name address phone')
      .sort({ date: 1 });
    
    res.json(appointments);
  } catch (error) {
    console.error('Error obteniendo citas:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Obtener una cita específica
export const getAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('client', 'name email phone')
      .populate('business', 'name address phone');

    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }

    res.json(appointment);
  } catch (error) {
    console.error('Error obteniendo cita:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Crear nueva cita
export const createAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const { business, service, date, startTime, endTime, notes } = req.body;

    const appointment = new Appointment({
      client: req.user.userId,
      business,
      service,
      date: new Date(date),
      startTime,
      endTime,
      notes
    });

    await appointment.save();
    
    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('business', 'name address phone');

    res.status(201).json(populatedAppointment);
  } catch (error) {
    console.error('Error creando cita:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Actualizar cita
export const updateAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, client: req.user.userId },
      req.body,
      { new: true, runValidators: true }
    ).populate('business', 'name address phone');

    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada o no autorizada' });
    }

    res.json(appointment);
  } catch (error) {
    console.error('Error actualizando cita:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Cancelar/eliminar cita
export const deleteAppointment = async (req: AuthRequest, res: Response) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, client: req.user.userId },
      { status: 'cancelled' },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada o no autorizada' });
    }

    res.json({ message: 'Cita cancelada correctamente' });
  } catch (error) {
    console.error('Error cancelando cita:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Obtener horarios disponibles para un negocio
export const getAvailableSlots = async (req: AuthRequest, res: Response) => {
  try {
    const { businessId } = req.params;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Fecha requerida' });
    }

    const business = await Business.findById(businessId);
    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado' });
    }

    // Obtener citas existentes para esa fecha
    const appointmentDate = new Date(date as string);
    const existingAppointments = await Appointment.find({
      business: businessId,
      date: appointmentDate,
      status: { $in: ['pending', 'confirmed'] }
    });

    // Aquí puedes implementar la lógica para calcular horarios disponibles
    // basado en working hours del negocio y citas existentes
    
    res.json({
      message: 'Horarios disponibles',
      date: appointmentDate,
      slots: [] // Implementar lógica de slots disponibles
    });
  } catch (error) {
    console.error('Error obteniendo horarios disponibles:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};