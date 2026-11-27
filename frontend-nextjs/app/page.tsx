import { obtenerProductos } from '@/services/productos';
import ProductoCard from '@/components/ProductoCard';

// pagina de SERVIDOR: los productos se cargan antes de enviar el HTML al navegador
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ buscar?: string; categoria?: string }>;
}) {
  // en las versiones recientes de Next, searchParams es una promesa
  const { buscar, categoria } = await searchParams;

  const productos = await obtenerProductos(buscar, categoria);

  // lista de categorias para el select
  const todos = await obtenerProductos();
  const categorias = [...new Set(todos.map((p) => p.categoria))];

  return (
    <div>
      <h1 className="mb-3">Catálogo de productos</h1>

      {/* formulario GET: al enviarlo, la URL cambia y la pagina se vuelve a cargar en el servidor */}
      <form method="get" action="/" className="row g-2 mb-4">
        <div className="col-12 col-md-5">
          <input
            type="text"
            name="buscar"
            defaultValue={buscar || ''}
            className="form-control"
            placeholder="Buscar por nombre..."
          />
        </div>
        <div className="col-12 col-md-4">
          <select name="categoria" defaultValue={categoria || ''} className="form-select">
            <option value="">Todas las categorías</option>
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="col-12 col-md-3 d-flex gap-2">
          <button type="submit" className="btn btn-dark">Buscar</button>
          <a href="/" className="btn btn-outline-secondary">Limpiar</a>
        </div>
      </form>

      {productos.length === 0 ? (
        <div className="alert alert-info">
          No hay productos para mostrar. Si la API estaba dormida, recarga la página en unos segundos.
        </div>
      ) : (
        <div className="row g-4">
          {productos.map((p) => (
            <div className="col-12 col-sm-6 col-lg-4" key={p._id}>
              <ProductoCard producto={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
