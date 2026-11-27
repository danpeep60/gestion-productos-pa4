import { Request, Response, NextFunction } from 'express';
import User from '../models/User.js';
import Producto from '../models/Producto.js';
import Pedido from '../models/Pedido.js';

// devuelve las cantidades que muestra el panel administrativo
export const obtenerResumen = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const usuarios = await User.countDocuments();
    const productos = await Producto.countDocuments();
    const pedidos = await Pedido.countDocuments();
    const pendientes = await Pedido.countDocuments({ estado: 'pendiente' });

    res.json({ usuarios, productos, pedidos, pendientes });
  } catch (error) {
    next(error);
  }
};
