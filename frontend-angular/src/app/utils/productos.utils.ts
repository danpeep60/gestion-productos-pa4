import { Producto } from '../models/producto';

// Funciones puras: no modifican la lista original y siempre devuelven lo mismo para los mismos datos

export const calcularPrecioPromedio = (productos: readonly Producto[]): number =>
  productos.length
    ? productos.reduce((suma, a) => suma + a.precio, 0) / productos.length
    : 0;

export const obtenerCategoriasUnicas = (productos: readonly Producto[]): string[] =>
  [...new Set(productos.map((a) => a.categoria))];

export const filtrarPorCategoria = (productos: readonly Producto[], categoria: string): Producto[] =>
  categoria ? productos.filter((a) => a.categoria === categoria) : [...productos];