'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCarrito } from '@/context/CarritoContext';
import { peticion, ErrorApi } from '@/services/api';

export default function CarritoPage() {
  const { items, total, cambiarCantidad, quitar, vaciar } = useCarrito();
  const { user, token, logout } = useAuth();
  const router = useRouter();

  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  // envia el pedido al backend
  const confirmarPedido = async () => {
    setError('');

    // si no hay sesion, primero debe iniciar sesion
    if (!user || !token) {
      router.push('/login');
      return;
    }

    setEnviando(true);
    try {
      await peticion('/pedidos', {
        metodo: 'POST',
        token: token,
        cuerpo: {
          items: items.map((i) => ({ producto: i.producto._id, cantidad: i.cantidad })),
        },
      });
      vaciar();
      router.push('/mis-pedidos');
    } catch (err) {
      // token vencido: se cierra la sesion y se vuelve al login
      if (err instanceof ErrorApi && err.status === 401) {
        logout();
        router.push('/login');
        return;
      }
      setError(err instanceof Error ? err.message : 'No se pudo registrar el pedido');
      setEnviando(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center">
        <h2>Tu carrito está vacío</h2>
        <Link href="/" className="btn btn-primary mt-3">Ir al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-3">Carrito de compras</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table align-middle bg-white">
          <thead className="table-dark">
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th style={{ width: '120px' }}>Cantidad</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.producto._id}>
                <td>{i.producto.nombre}</td>
                <td>S/ {i.producto.precio.toFixed(2)}</td>
                <td>
                  <input
                    type="number"
                    min={1}
                    max={i.producto.stock}
                    className="form-control form-control-sm"
                    value={i.cantidad}
                    onChange={(e) => cambiarCantidad(i.producto._id, Number(e.target.value) || 1)}
                  />
                </td>
                <td>S/ {(i.producto.precio * i.cantidad).toFixed(2)}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => quitar(i.producto._id)}>Quitar</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan={3} className="text-end">Total</th>
              <th colSpan={2}>S/ {total.toFixed(2)}</th>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-success" onClick={confirmarPedido} disabled={enviando}>
          {enviando ? 'Enviando...' : user ? 'Confirmar pedido' : 'Inicia sesión para comprar'}
        </button>
        <button className="btn btn-outline-secondary" onClick={vaciar}>Vaciar carrito</button>
      </div>
    </div>
  );
}
