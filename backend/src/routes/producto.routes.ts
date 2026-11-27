import { Router } from 'express';
import {
  obtenerProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from '../controllers/producto.controller.js';
import { validarProducto } from '../middleware/validarProducto.js';
import { verificarToken, permitirRoles } from '../middleware/auth.js';

const router = Router();

// ver productos es publico (lo usa la tienda de Next.js)
router.get('/', obtenerProductos);
router.get('/:id', obtenerProducto);

// solo el administrador crea, edita y elimina
router.post('/', verificarToken, permitirRoles('admin'), validarProducto, crearProducto);
router.put('/:id', verificarToken, permitirRoles('admin'), validarProducto, actualizarProducto);
router.delete('/:id', verificarToken, permitirRoles('admin'), eliminarProducto);

export default router;
