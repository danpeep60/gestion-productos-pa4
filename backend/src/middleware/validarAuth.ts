import { Request, Response, NextFunction } from 'express';

// revisa que el correo tenga forma de correo
const emailValido = (e: string) => /^\S+@\S+\.\S+$/.test(e || '');

export const validarRegistro = (req: Request, res: Response, next: NextFunction) => {
  const { nombre, email, password } = req.body || {};
  const errores: string[] = [];

  if (!nombre || nombre.trim().length < 3) errores.push('El nombre debe tener al menos 3 caracteres');
  if (!emailValido(email)) errores.push('El correo no es válido');
  if (!password || password.length < 6) errores.push('La contraseña debe tener al menos 6 caracteres');

  if (errores.length > 0) {
    res.status(400).json({ mensaje: errores.join('. ') });
    return;
  }
  next();
};

export const validarLogin = (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body || {};

  if (!emailValido(email) || !password) {
    res.status(400).json({ mensaje: 'Correo y contraseña son obligatorios' });
    return;
  }
  next();
};
