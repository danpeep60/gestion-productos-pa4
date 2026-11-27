'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCarrito } from '@/context/CarritoContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cantidadTotal } = useCarrito();
  const router = useRouter();

  const cerrarSesion = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" href="/">TecnoTienda</Link>
        <div className="d-flex flex-wrap align-items-center gap-2 ms-auto">
          <Link className="btn btn-sm btn-outline-light" href="/">Catálogo</Link>
          <Link className="btn btn-sm btn-outline-light" href="/carrito">Carrito ({cantidadTotal})</Link>

          {user ? (
            <>
              <Link className="btn btn-sm btn-outline-light" href="/mis-pedidos">Mis pedidos</Link>
              <span className="navbar-text mx-2">{user.nombre}</span>
              <button className="btn btn-sm btn-light" onClick={cerrarSesion}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <Link className="btn btn-sm btn-light" href="/login">Ingresar</Link>
              <Link className="btn btn-sm btn-success" href="/registro">Registrarse</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
