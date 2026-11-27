'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Producto } from '@/services/tipos';

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

interface CarritoContextType {
  items: ItemCarrito[];
  total: number;
  cantidadTotal: number;
  agregar: (producto: Producto, cantidad: number) => void;
  cambiarCantidad: (id: string, cantidad: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
}

const CarritoContext = createContext<CarritoContextType | null>(null);

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [listo, setListo] = useState(false);

  // se recupera el carrito guardado en el navegador
  useEffect(() => {
    try {
      const guardado = localStorage.getItem('carrito');
      if (guardado) setItems(JSON.parse(guardado));
    } catch {
      setItems([]);
    }
    setListo(true);
  }, []);

  // cada vez que cambia el carrito se vuelve a guardar
  useEffect(() => {
    if (listo) {
      localStorage.setItem('carrito', JSON.stringify(items));
    }
  }, [items, listo]);

  const agregar = (producto: Producto, cantidad: number) => {
    const existente = items.find((i) => i.producto._id === producto._id);

    if (existente) {
      // si ya estaba, se suma la cantidad (sin pasar el stock)
      const nueva = Math.min(existente.cantidad + cantidad, producto.stock);
      setItems(items.map((i) => (i.producto._id === producto._id ? { ...i, cantidad: nueva } : i)));
    } else {
      setItems([...items, { producto, cantidad: Math.min(cantidad, producto.stock) }]);
    }
  };

  const cambiarCantidad = (id: string, cantidad: number) => {
    setItems(
      items.map((i) => {
        if (i.producto._id !== id) return i;
        const valida = Math.max(1, Math.min(cantidad, i.producto.stock));
        return { ...i, cantidad: valida };
      })
    );
  };

  const quitar = (id: string) => {
    setItems(items.filter((i) => i.producto._id !== id));
  };

  const vaciar = () => setItems([]);

  const total = items.reduce((suma, i) => suma + i.producto.precio * i.cantidad, 0);
  const cantidadTotal = items.reduce((suma, i) => suma + i.cantidad, 0);

  return (
    <CarritoContext.Provider value={{ items, total, cantidadTotal, agregar, cambiarCantidad, quitar, vaciar }}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito(): CarritoContextType {
  const contexto = useContext(CarritoContext);
  if (!contexto) throw new Error('useCarrito debe usarse dentro de CarritoProvider');
  return contexto;
}
