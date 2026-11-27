'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { peticion, ErrorApi } from '@/services/api';
import { Pedido } from '@/services/tipos';

export default function DetallePedidoPage() {
  // el id viene de la URL /mis-pedidos/[id]
  const params = useParams<{ id: string }>();
  const { user, token, cargando, logout } = useAuth();
  const router = useRouter();

  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (cargando) return;

    if (!user || !token) {
      router.push('/login');
      return;
    }

    peticion<Pedido>('/pedidos/' + params.id, { token })
      .then((datos) => setPedido(datos))
      .catch((err) => {
        if (err instanceof ErrorApi && err.status === 401) {
          logout();
          router.push('/login');
          return;
        }
        setError(err instanceof Error ? err.message : 'No se pudo cargar el pedido');
      });
  }, [cargando, user, token, params.id, router, logout]);

  return (
    <div>
      <Link href="/mis-pedidos" className="btn btn-sm btn-secondary mb-3">&larr; Volver a mis pedidos</Link>

      {error && <div className="alert alert-danger">{error}</div>}

      {pedido && (
        <div>
          <h2>Detalle del pedido</h2>
          <p className="mb-1"><strong>Fecha:</strong> {new Date(pedido.createdAt).toLocaleString('es-PE')}</p>
          <p><strong>Estado:</strong> <span className={'badge estado-' + pedido.estado}>{pedido.estado}</span></p>

          <div className="table-responsive">
            <table className="table align-middle bg-white">
              <thead className="table-dark">
                <tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr>
              </thead>
              <tbody>
                {pedido.items.map((i) => (
                  <tr key={i.producto}>
                    <td>{i.nombre}</td>
                    <td>S/ {i.precio.toFixed(2)}</td>
                    <td>{i.cantidad}</td>
                    <td>S/ {(i.precio * i.cantidad).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><th colSpan={3} className="text-end">Total</th><th>S/ {pedido.total.toFixed(2)}</th></tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
