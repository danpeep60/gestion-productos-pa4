import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// crea el token JWT con el id y el rol del usuario
const firmar = (u: any) =>
  jwt.sign({ id: u._id, rol: u.rol }, process.env.JWT_SECRET as string, {
    expiresIn: (process.env.JWT_EXPIRES_IN || '1h') as any,
  });

// datos del usuario que se envian al frontend (sin la contrasena)
const limpio = (u: any) => ({ id: u._id, nombre: u.nombre, email: u.email, rol: u.rol });

// registro: el rol nunca se toma del body, siempre sera cliente
export const registrar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nombre, email, password } = req.body;

    const existe = await User.findOne({ email: email.toLowerCase() });
    if (existe) {
      res.status(409).json({ mensaje: 'El correo ya está registrado' });
      return;
    }

    // la contrasena se guarda cifrada con bcrypt
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ nombre, email, password: hash });

    res.status(201).json({ token: firmar(user), user: limpio(user) });
  } catch (error) {
    next(error);
  }
};

// login: compara la contrasena y devuelve el token
export const iniciarSesion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      res.status(401).json({ mensaje: 'Credenciales inválidas' });
      return;
    }

    const correcta = await bcrypt.compare(password, user.password);
    if (!correcta) {
      res.status(401).json({ mensaje: 'Credenciales inválidas' });
      return;
    }

    res.json({ token: firmar(user), user: limpio(user) });
  } catch (error) {
    next(error);
  }
};
