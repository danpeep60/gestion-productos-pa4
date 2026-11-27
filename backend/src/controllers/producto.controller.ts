import mongoose from 'mongoose';
import { Request, Response, NextFunction } from 'express';
import Producto from '../models/Producto.js';

// revisa que el id tenga formato de ObjectId
const idValido = (id: string) => mongoose.isValidObjectId(id);

// GET /api/productos?buscar=mouse&categoria=Accesorios
export const obtenerProductos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const filtro: any = {};

    // filtro por categoria exacta
    if (req.query.categoria) {
      filtro.categoria = String(req.query.categoria);
    }

    // busqueda por nombre (se escapan los simbolos especiales de regex)
    if (req.query.buscar) {
      const texto = String(req.query.buscar).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filtro.nombre = { $regex: texto, $options: 'i' };
    }

    const productos = await Producto.find(filtro).sort({ createdAt: -1 });
    res.json(productos);
  } catch (error) {
    next(error);
  }
};

export const obtenerProducto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    if (!idValido(id)) {
      res.status(400).json({ mensaje: 'ID no válido' });
      return;
    }

    const producto = await Producto.findById(id);
    if (!producto) {
      res.status(404).json({ mensaje: 'Producto no encontrado' });
      return;
    }
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

export const crearProducto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nombre, categoria, precio, stock, descripcion, imagen } = req.body;
    const producto = await Producto.create({ nombre, categoria, precio, stock, descripcion, imagen });
    res.status(201).json(producto);
  } catch (error) {
    next(error);
  }
};

export const actualizarProducto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    if (!idValido(id)) {
      res.status(400).json({ mensaje: 'ID no válido' });
      return;
    }

    const { nombre, categoria, precio, stock, descripcion, imagen } = req.body;
    const producto = await Producto.findByIdAndUpdate(
      id,
      { nombre, categoria, precio, stock, descripcion, imagen },
      { new: true, runValidators: true }
    );

    if (!producto) {
      res.status(404).json({ mensaje: 'Producto no encontrado' });
      return;
    }
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

export const eliminarProducto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    if (!idValido(id)) {
      res.status(400).json({ mensaje: 'ID no válido' });
      return;
    }

    const producto = await Producto.findByIdAndDelete(id);
    if (!producto) {
      res.status(404).json({ mensaje: 'Producto no encontrado' });
      return;
    }
    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    next(error);
  }
};
