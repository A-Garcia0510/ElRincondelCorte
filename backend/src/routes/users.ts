import express from 'express';
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser
} from '../controllers/userController';
import { auth } from '../utils/auth';

const router = express.Router();

// Rutas de usuarios (requieren autenticación)
router.get('/', auth, getUsers);
router.get('/:id', auth, getUser);
router.put('/:id', auth, updateUser);
router.delete('/:id', auth, deleteUser);

export default router;