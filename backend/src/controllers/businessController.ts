import { Response } from 'express';
import Business from '../models/Business';
import { AuthRequest } from '../utils/auth';

// Obtener todos los negocios
export const getBusinesses = async (req: AuthRequest, res: Response) => {
  try {
    const businesses = await Business.find({ isActive: true }).populate('owner', 'name email');
    res.json(businesses);
  } catch (error) {
    console.error('Error obteniendo negocios:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Obtener un negocio específico
export const getBusiness = async (req: AuthRequest, res: Response) => {
  try {
    const business = await Business.findById(req.params.id).populate('owner', 'name email');
    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado' });
    }
    res.json(business);
  } catch (error) {
    console.error('Error obteniendo negocio:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Crear negocio
export const createBusiness = async (req: AuthRequest, res: Response) => {
  try {
    const businessData = {
      ...req.body,
      owner: req.user.userId
    };

    const business = new Business(businessData);
    await business.save();

    const populatedBusiness = await Business.findById(business._id).populate('owner', 'name email');
    res.status(201).json(populatedBusiness);
  } catch (error) {
    console.error('Error creando negocio:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Actualizar negocio
export const updateBusiness = async (req: AuthRequest, res: Response) => {
  try {
    const business = await Business.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.userId },
      req.body,
      { new: true, runValidators: true }
    ).populate('owner', 'name email');

    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado o no autorizado' });
    }

    res.json(business);
  } catch (error) {
    console.error('Error actualizando negocio:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Eliminar negocio
export const deleteBusiness = async (req: AuthRequest, res: Response) => {
  try {
    const business = await Business.findOneAndDelete({ _id: req.params.id, owner: req.user.userId });
    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado o no autorizado' });
    }
    res.json({ message: 'Negocio eliminado correctamente' });
  } catch (error) {
    console.error('Error eliminando negocio:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Obtener servicios de un negocio
export const getBusinessServices = async (req: AuthRequest, res: Response) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado' });
    }
    res.json(business.services);
  } catch (error) {
    console.error('Error obteniendo servicios:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Agregar servicio a negocio
export const addBusinessService = async (req: AuthRequest, res: Response) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, owner: req.user.userId });
    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado o no autorizado' });
    }

    business.services.push(req.body);
    await business.save();

    res.status(201).json(business.services);
  } catch (error) {
    console.error('Error agregando servicio:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Actualizar servicio de negocio
export const updateBusinessService = async (req: AuthRequest, res: Response) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, owner: req.user.userId });
    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado o no autorizado' });
    }

    const serviceIndex = business.services.findIndex(
      (service: any) => service._id.toString() === req.params.serviceId
    );
    
    if (serviceIndex === -1) {
      return res.status(404).json({ message: 'Servicio no encontrado' });
    }

    Object.assign(business.services[serviceIndex], req.body);
    await business.save();

    res.json(business.services);
  } catch (error) {
    console.error('Error actualizando servicio:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Eliminar servicio de negocio
export const deleteBusinessService = async (req: AuthRequest, res: Response) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, owner: req.user.userId });
    if (!business) {
      return res.status(404).json({ message: 'Negocio no encontrado o no autorizado' });
    }

    business.services = business.services.filter(
      (service: any) => service._id.toString() !== req.params.serviceId
    );
    await business.save();

    res.json(business.services);
  } catch (error) {
    console.error('Error eliminando servicio:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};