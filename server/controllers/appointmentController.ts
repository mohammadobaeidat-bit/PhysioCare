import { Request, Response } from 'express';
import { Appointment } from '../models/Appointment';

export const createAppointment = async (req: Request, res: Response) => {
  try {
    const { date, time } = req.body;

    // فحص إذا كان الموعد موجود مسبقاً
    const existingAppointment = await Appointment.findOne({ date, time });

    if (existingAppointment) {
      return res.status(400).json({ 
        message: 'عذراً، هذا الموعد محجوز مسبقاً بنفس التاريخ والوقت. يرجى اختيار موعد آخر.' 
      });
    }

    const appointment = new Appointment(req.body);
    await appointment.save();
    
    res.status(201).json({
      ...appointment.toObject(),
      id: appointment._id.toString()
    });
  } catch (error) {
    res.status(400).json({ message: 'Error creating appointment' });
  }
};

export const getAppointments = async (req: Request, res: Response) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    const mapped = appointments.map(app => ({
      ...app.toObject(),
      id: app._id.toString()
    }));
    res.json(mapped);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching appointments' });
  }
};

export const updateAppointmentStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(id, { status }, { new: true });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json({
      ...appointment.toObject(),
      id: appointment._id.toString()
    });
  } catch (error) {
    res.status(400).json({ message: 'Error updating appointment' });
  }
};

export const deleteAppointment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Appointment.findByIdAndDelete(id);
    res.json({ message: 'Appointment deleted' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting appointment' });
  }
};
