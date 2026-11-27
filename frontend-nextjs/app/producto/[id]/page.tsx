import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { obtenerProducto } from '@/services/productos';
import AgregarAlCarrito from '@/components/AgregarAlCarrito';

// el titulo de la pestana cambia segun el producto (SEO)
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const producto = await obtenerProducto(id);

  return {
    title: producto ? producto.nombre + ' | TecnoTienda' : 'Producto no encontrado',
    description: producto?.descripcion || 'Detalle del producto',
  };
}

export default async function DetalleProducto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const producto = await obtenerProducto(id);

  // si no existe, Next muestra la pagina 404
  if (!producto) {
    notFound();
  }

  return (
    <div>
      <Link href="/" className="btn btn-sm btn-secondary mb-3">&larr; Volver al catálogo</Link>

      <div className="row g-4">
        <div className="col-12 col-md-6">
          {producto.imagen ? (
            <Image
              src={producto.imagen}
              alt={producto.nombre}
              width={600}
              height={400}
              priority
              style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
            />
          ) : (
            <div className="bg-light d-flex align-items-center justify-content-center text-muted rounded" style={{ height: '320px' }}>
              Sin imagen
            </div>
          )}
        </div>

        <div className="col-12 col-md-6">
          <small className="text-muted">{producto.categoria}</small>
          <h1>{producto.nombre}</h1>
          <h3 className="text-primary">S/ {producto.precio.toFixed(2)}</h3>
          <p>{producto.descripcion}</p>
          <p className="text-muted">Unidades disponibles: {producto.stock}</p>
          <AgregarAlCarrito producto={producto} />
        </div>
      </div>
    </div>
  );
}
