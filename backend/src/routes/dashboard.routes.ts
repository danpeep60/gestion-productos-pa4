import { Router } from 'express';
import { obtenerResumen } from '../controllers/dashboard.controller.js';
import { verificarToken, permitirRoles } from '../middleware/auth.js';

const router = Router();

// solo el administrador ve el resumen
router.get('/', verificarToken, permitirRoles('admin'), obtenerResumen);

export default router;
