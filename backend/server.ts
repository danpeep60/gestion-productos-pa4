import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { conectarDB } from './src/config/db.js';
import authRoutes from './src/routes/auth.routes.js';
import productoRoutes from './src/routes/producto.routes.js';
import pedidoRoutes from './src/routes/pedido.routes.js';
import dashboardRoutes from './src/routes/dashboard.routes.js';

const app = express();
const PORT = process.env.PORT || 4000;

// sitios autorizados a usar la API (Angular y Next.js)
const origenes = (process.env.CORS_ORIGINS || 'http://localhost:4200').split(',');
app.use(cors({ origin: origenes }));
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({ mensaje: 'API de Gestión de Productos funcionando' });
});

app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/dashboard', dashboardRoutes);

// ruta no encontrada
app.use((req: Request, res: Response) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

// manejo central de errores
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error(error);

  if (error.name === 'ValidationError') {
    const mensajes = Object.values(error.errors).map((e: any) => e.message);
    res.status(400).json({ mensaje: mensajes.join('. ') });
    return;
  }
  if (error.code === 11000) {
    res.status(409).json({ mensaje: 'El correo ya está registrado' });
    return;
  }
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

conectarDB().then(() => {
  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
});
