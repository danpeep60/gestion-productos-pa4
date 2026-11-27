import mongoose from 'mongoose';
import { Response, NextFunction } from 'express';
import Pedido, { ESTADOS } from '../models/Pedido.js';
import Producto from '../models/Producto.js';
import { PeticionAuth } from '../middleware/auth.js';

// el cliente envia: { items: [ { producto: "id", cantidad: 2 } ] }
export const crearPedido = async (req: PeticionAuth, res: Response, next: NextFunction) => {
  try {
    const { items } = req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      res.status(400).json({ mensaje: 'El pedido no tiene productos' });
      return;
    }

    const itemsPedido: any[] = [];
    let total = 0;

    // se revisa cada producto en la base de datos
    for (const item of items) {
      if (!mongoose.isValidObjectId(item.producto)) {
        res.status(400).json({ mensaje: 'Producto no válido' });
        return;
      }

      const producto = await Producto.findById(item.producto);
      if (!producto) {
        res.status(400).json({ mensaje: 'Uno de los productos ya no existe' });
        return;
      }

      const cantidad = Number(item.cantidad);
      if (!Number.isInteger(cantidad) || cantidad < 1) {
        res.status(400).json({ mensaje: 'Cantidad no válida para ' + producto.nombre });
        return;
      }
      if (producto.stock < cantidad) {
        res.status(400).json({ mensaje: 'Stock insuficiente para ' + producto.nombre });
        return;
      }

      // el precio sale de la base de datos, no del navegador
      itemsPedido.push({
        producto: producto._id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: cantidad,
      });
      total = total + producto.precio * cantidad;
    }

    // se descuenta el stock de cada producto
    for (const item of itemsPedido) {
      await Producto.findByIdAndUpdate(item.producto, { $inc: { stock: -item.cantidad } });
    }

    const pedido = await Pedido.create({ usuario: req.user!.id, items: itemsPedido, total: total });
    res.status(201).json(pedido);
  } catch (error) {
    next(error);
  }
};

// historial del cliente que inicio sesion
export const obtenerMisPedidos = async (req: PeticionAuth, res: Response, next: NextFunction) => {
  try {
    const pedidos = await Pedido.find({ usuario: req.user!.id }).sort({ createdAt: -1 });
    res.json(pedidos);
  } catch (error) {
    next(error);
  }
};

// todos los pedidos (solo admin)
export const obtenerPedidos = async (req: PeticionAuth, res: Response, next: NextFunction) => {
  try {
    const pedidos = await Pedido.find().populate('usuario', 'nombre email').sort({ createdAt: -1 });
    res.json(pedidos);
  } catch (error) {
    next(error);
  }
};

// detalle de un pedido: el cliente solo puede ver los suyos
export const obtenerPedido = async (req: PeticionAuth, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ mensaje: 'ID no válido' });
      return;
    }

    const pedido = await Pedido.findById(id).populate('usuario', 'nombre email');
    if (!pedido) {
      res.status(404).json({ mensaje: 'Pedido no encontrado' });
      return;
    }

    const esDelUsuario = String((pedido.usuario as any)._id) === req.user!.id;
    if (req.user!.rol !== 'admin' && !esDelUsuario) {
      res.status(403).json({ mensaje: 'No tienes permisos para ver este pedido' });
      return;
    }

    res.json(pedido);
  } catch (error) {
    next(error);
  }
};

// cambia el estado del pedido (solo admin)
export const cambiarEstado = async (req: PeticionAuth, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const { estado } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ mensaje: 'ID no válido' });
      return;
    }
    if (!ESTADOS.includes(estado)) {
      res.status(400).json({ mensaje: 'Estado no válido' });
      return;
    }

    const pedido = await Pedido.findByIdAndUpdate(id, { estado }, { new: true });
    if (!pedido) {
      res.status(404).json({ mensaje: 'Pedido no encontrado' });
      return;
    }
    res.json(pedido);
  } catch (error) {
    next(error);
  }
};
