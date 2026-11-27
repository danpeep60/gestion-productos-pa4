// funciones para hablar con el backend (Express)

// la URL de la API viene de la variable de entorno
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// error propio para poder revisar el codigo HTTP (por ejemplo 401)
export class ErrorApi extends Error {
  status: number;

  constructor(mensaje: string, status: number) {
    super(mensaje);
    this.status = status;
  }
}

interface Opciones {
  metodo?: string;
  cuerpo?: unknown;
  token?: string | null;
}

// peticion generica: agrega el token si existe y lanza ErrorApi si algo falla
export async function peticion<T>(ruta: string, opciones: Opciones = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (opciones.token) {
    headers['Authorization'] = 'Bearer ' + opciones.token;
  }

  const respuesta = await fetch(API_URL + ruta, {
    method: opciones.metodo || 'GET',
    headers: headers,
    body: opciones.cuerpo ? JSON.stringify(opciones.cuerpo) : undefined,
    cache: 'no-store',
  });

  const datos = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    throw new ErrorApi(datos.mensaje || 'Error en la petición', respuesta.status);
  }

  return datos as T;
}
