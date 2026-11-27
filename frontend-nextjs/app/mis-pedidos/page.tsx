'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { peticion, ErrorApi } from '@/services/api';
import { Pedido } from '@/services/tipos';

export default function MisPedidosPage() {
  const { user, token, cargando, logout } = useAuth();
  const router = useRouter();

  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [error, setError] = useState('');
  const [cargandoPedidos, setCargandoPedidos] = useState(true);

  useEffect(() => {
    // esperar a que se lea la sesion guardada
    if (cargando) return;

    // sin sesion no se puede ver esta pagina
    if (!user || !token) {
      router.push('/login');
      return;
    }

    peticion<Pedido[]>('/pedidos/mis-pedidos', { token })
      .then((datos) => setPedidos(datos))
      .catch((err) => {
        if (err instanceof ErrorApi && err.status === 401) {
          logout();
          router.push('/login');
          return;
        }
        setError('No se pudieron cargar tus pedidos');
      })
      .finally(() => setCargandoPedidos(false));
  }, [cargando, user, token, router, logout]);

  if (cargando || cargandoPedidos) {
    return <p>Cargando...</p>;
  }

  return (
    <div>
      <h2 className="mb-3">Mis pedidos</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table align-middle bg-white">
          <thead className="table-dark">
            <tr>
              <th>Fecha</th>
              <th>Productos</th>
              <th>Total</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((p) => (
              <tr key={p._id}>
                <td>{new Date(p.createdAt).toLocaleString('es-PE')}</td>
                <td>{p.items.length}</td>
                <td>S/ {p.total.toFixed(2)}</td>
                <td><span className={'badge estado-' + p.estado}>{p.estado}</span></td>
                <td className="text-end">
                  <Link href={'/mis-pedidos/' + p._id} className="btn btn-sm btn-outline-primary">Ver detalle</Link>
                </td>
              </tr>
            ))}
            {pedidos.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-muted">Todavía no has hecho pedidos</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
