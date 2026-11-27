import { API_URL } from './api';
import { Producto } from './tipos';

// estas funciones se usan en paginas de SERVIDOR (el HTML llega ya con los datos)
// revalidate: Next guarda la respuesta 30 segundos para que la pagina cargue rapido

export async function obtenerProductos(buscar?: string, categoria?: string): Promise<Producto[]> {
  const params = new URLSearchParams();
  if (buscar) params.set('buscar', buscar);
  if (categoria) params.set('categoria', categoria);

  const texto = params.toString();
  const url = API_URL + '/productos' + (texto ? '?' + texto : '');

  try {
    const respuesta = await fetch(url, { next: { revalidate: 30 } });
    if (!respuesta.ok) return [];
    return await respuesta.json();
  } catch {
    // si la API esta dormida o caida, la pagina se muestra vacia en vez de romperse
    return [];
  }
}

export async function obtenerProducto(id: string): Promise<Producto | null> {
  try {
    const respuesta = await fetch(API_URL + '/productos/' + id, { next: { revalidate: 30 } });
    if (!respuesta.ok) return null;
    return await respuesta.json();
  } catch {
    return null;
  }
}
