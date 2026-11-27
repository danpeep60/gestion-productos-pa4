'use client';

import { useState } from 'react';
import { useCarrito } from '@/context/CarritoContext';
import { Producto } from '@/services/tipos';

// boton con cantidad para la pagina de detalle
export default function AgregarAlCarrito({ producto }: { producto: Producto }) {
  const { agregar } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState('');

  if (producto.stock === 0) {
    return <div className="alert alert-danger">Producto agotado</div>;
  }

  const manejarClick = () => {
    agregar(producto, cantidad);
    setMensaje('Producto agregado al carrito');
  };

  return (
    <div>
      <div className="input-group mb-3" style={{ maxWidth: '220px' }}>
        <span className="input-group-text">Cantidad</span>
        <input
          type="number"
          min={1}
          max={producto.stock}
          className="form-control"
          value={cantidad}
          onChange={(e) => setCantidad(Math.max(1, Math.min(Number(e.target.value) || 1, producto.stock)))}
        />
      </div>
      <button className="btn btn-primary" onClick={manejarClick}>Agregar al carrito</button>
      {mensaje && <p className="text-success mt-2">{mensaje}</p>}
    </div>
  );
}
