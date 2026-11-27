import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// peticion que ademas guarda los datos del usuario sacados del token
export interface PeticionAuth extends Request {
  user?: { id: string; rol: string };
}

// revisa que el token JWT sea valido
export const verificarToken = (req: PeticionAuth, res: Response, next: NextFunction) => {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;

  if (!token) {
    res.status(401).json({ mensaje: 'Token requerido' });
    return;
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string; rol: string };
    next();
  } catch (e: any) {
    res.status(401).json({
      mensaje: e.name === 'TokenExpiredError' ? 'Token expirado' : 'Token inválido',
    });
  }
};

// solo deja pasar a los roles indicados
export const permitirRoles = (...roles: string[]) => (req: PeticionAuth, res: Response, next: NextFunction) => {
  if (req.user && roles.includes(req.user.rol)) {
    next();
  } else {
    res.status(403).json({ mensaje: 'No tienes permisos para esta acción' });
  }
};
