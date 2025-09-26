import express from 'express';
import { register, login, getProfile } from '../controllers/authController';
import { auth } from '../utils/auth';

const router = express.Router();

// Ruta para registro
router.post('/register', register);

// Ruta para login
router.post('/login', login);

// Ruta para obtener perfil (requiere autenticación)
router.get('/profile', auth, getProfile);

export default router;