import express from 'express';
import { 
  createBusiness, 
  getBusinesses, 
  getBusiness, 
  updateBusiness, 
  deleteBusiness,
  getBusinessServices,
  addBusinessService,
  updateBusinessService,
  deleteBusinessService
} from '../controllers/businessController';
import { auth } from '../utils/auth';

const router = express.Router();

// Rutas de negocios
router.get('/', getBusinesses);
router.get('/:id', getBusiness);
router.post('/', auth, createBusiness);
router.put('/:id', auth, updateBusiness);
router.delete('/:id', auth, deleteBusiness);

// Rutas de servicios de negocios
router.get('/:id/services', getBusinessServices);
router.post('/:id/services', auth, addBusinessService);
router.put('/:id/services/:serviceId', auth, updateBusinessService);
router.delete('/:id/services/:serviceId', auth, deleteBusinessService);

export default router;