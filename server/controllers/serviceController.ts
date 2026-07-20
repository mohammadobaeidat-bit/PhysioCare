import { Request, Response } from 'express';
import { Service } from '../models/Service';

export const getServices = async (req: Request, res: Response) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    const mapped = services.map((service: any) => ({
      ...service.toObject(),
      id: service._id.toString(),
    }));

    res.json(mapped);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Error fetching services' });
  }
};

export const createService = async (req: Request, res: Response) => {
  try {
    const { title, description, icon, price, category, image } = req.body;

    if (!title || !description || price === undefined) {
      return res.status(400).json({
        message: 'title, description, and price are required',
      });
    }

    const service = new Service({
      title,
      description,
      icon: icon || 'Activity',
      price: Number(price),
      category: category || 'treatment',
      image: image || '',
    });

    await service.save();

    res.status(201).json({
      ...service.toObject(),
      id: service._id.toString(),
    });
  } catch (error) {
    console.error('Create service error:', error);
    res.status(400).json({ message: 'Error creating service' });
  }
};