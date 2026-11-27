import Link from 'next/link';
import Image from 'next/image';
import { Producto } from '@/services/tipos';

// tarjeta reutilizable para mostrar un producto en el catalogo
export default function ProductoCard({ producto }: { producto: Producto }) {
  return (
    <div className="card h-100 shadow-sm">
      {producto.imagen ? (
        <Image
          src={producto.imagen}
          alt={producto.nombre}
          width={400}
          height={220}
          style={{ width: '100%', height: '220px', objectFit: 'cover' }}
        />
      ) : (
        <div className="bg-light d-flex align-items-center justify-content-center text-muted" style={{ height: '220px' }}>
          Sin imagen
        </div>
      )}

      <div className="card-body d-flex flex-column">
        <small className="text-muted">{producto.categoria}</small>
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text text-muted flex-grow-1">{producto.descripcion}</p>
        <div className="d-flex justify-content-between align-items-center">
          <strong>S/ {producto.precio.toFixed(2)}</strong>
          {producto.stock > 0 ? (
            <span className="badge bg-success">Stock: {producto.stock}</span>
          ) : (
            <span className="badge bg-danger">Agotado</span>
          )}
        </div>
        <Link href={'/producto/' + producto._id} className="btn btn-dark mt-3">Ver detalle</Link>
      </div>
    </div>
  );
}
