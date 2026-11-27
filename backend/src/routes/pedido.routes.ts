import { Router } from 'express';
import {
  crearPedido,
  obtenerMisPedidos,
  obtenerPedidos,
  obtenerPedido,
  cambiarEstado,
} from '../controllers/pedido.controller.js';
import { verificarToken, permitirRoles } from '../middleware/auth.js';

const router = Router();

// todas las rutas de pedidos exigen sesion iniciada
router.use(verificarToken);

router.post('/', crearPedido);
// esta ruta va ANTES de /:id para que no la confunda con un id
router.get('/mis-pedidos', obtenerMisPedidos);
router.get('/', permitirRoles('admin'), obtenerPedidos);
router.get('/:id', obtenerPedido);
router.put('/:id/estado', permitirRoles('admin'), cambiarEstado);

export default router;
