import { Request, Response, NextFunction } from 'express';

// valida los datos de un producto antes de guardarlo
export const validarProducto = (req: Request, res: Response, next: NextFunction) => {
  const { nombre, categoria, precio, stock } = req.body || {};
  const errores: string[] = [];

  if (!nombre || nombre.trim().length < 3) errores.push('El nombre debe tener al menos 3 caracteres');
  if (!categoria || !categoria.trim()) errores.push('La categoría es obligatoria');
  if (precio === undefined || precio === '' || isNaN(Number(precio)) || Number(precio) < 0) {
    errores.push('El precio debe ser un número mayor o igual a 0');
  }
  if (stock === undefined || stock === '' || isNaN(Number(stock)) || Number(stock) < 0) {
    errores.push('El stock debe ser un número mayor o igual a 0');
  }

  if (errores.length > 0) {
    res.status(400).json({ mensaje: errores.join('. ') });
    return;
  }
  next();
};
