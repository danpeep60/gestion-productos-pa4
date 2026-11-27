import 'dotenv/config';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import Producto from './src/models/Producto.js';
import User from './src/models/User.js';
import Pedido from './src/models/Pedido.js';

// productos de prueba
const productos = [
  { nombre: 'Laptop Lenovo IdeaPad', categoria: 'Tecnología', precio: 2499.9, stock: 8, descripcion: 'Laptop 15.6" 8GB RAM, 512GB SSD' },
  { nombre: 'Mouse inalámbrico', categoria: 'Accesorios', precio: 45.5, stock: 40, descripcion: 'Mouse óptico 2.4GHz' },
  { nombre: 'Teclado mecánico', categoria: 'Accesorios', precio: 189, stock: 15, descripcion: 'Switch rojo, retroiluminado' },
  { nombre: 'Monitor 24 pulgadas', categoria: 'Tecnología', precio: 699, stock: 12, descripcion: 'Full HD, 75Hz' },
  { nombre: 'Mochila para laptop', categoria: 'Accesorios', precio: 120, stock: 25, descripcion: 'Resistente al agua' },
  { nombre: 'Audífonos Bluetooth', categoria: 'Audio', precio: 159.9, stock: 20, descripcion: 'Cancelación de ruido' },
];

await mongoose.connect(process.env.MONGO_URI as string);

// se borra todo lo anterior de ESTA base de datos
await Pedido.deleteMany();
await Producto.deleteMany();
await User.deleteMany();

const creados = await Producto.insertMany(productos);
console.log('Productos de prueba insertados');

// usuarios de prueba (las contrasenas se guardan cifradas con bcrypt)
await User.create({ nombre: 'Administrador', email: 'admin@demo.com', password: await bcrypt.hash('Admin123*', 10), rol: 'admin' });
const cliente = await User.create({ nombre: 'Cliente Demo', email: 'cliente@demo.com', password: await bcrypt.hash('Cliente123*', 10), rol: 'cliente' });
console.log('Usuarios de prueba creados');

// un pedido de ejemplo para que el dashboard no salga vacio
await Pedido.create({
  usuario: cliente._id,
  items: [
    { producto: creados[1]._id, nombre: creados[1].nombre, precio: creados[1].precio, cantidad: 2 },
    { producto: creados[2]._id, nombre: creados[2].nombre, precio: creados[2].precio, cantidad: 1 },
  ],
  total: creados[1].precio * 2 + creados[2].precio,
  estado: 'pendiente',
});
console.log('Pedido de prueba creado');

await mongoose.disconnect();
