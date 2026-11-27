import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// servicio generico con las 5 operaciones CRUD
export abstract class CrudService<T> {
  constructor(protected http: HttpClient, protected url: string) {}

  // params permite enviar filtros, por ejemplo { buscar: 'mouse', categoria: 'Audio' }
  obtenerTodos(params?: Record<string, string>): Observable<T[]> {
    return this.http.get<T[]>(this.url, { params });
  }
  obtenerPorId(id: string): Observable<T> { return this.http.get<T>(`${this.url}/${id}`); }
  crear(data: T): Observable<T> { return this.http.post<T>(this.url, data); }
  actualizar(id: string, data: T): Observable<T> { return this.http.put<T>(`${this.url}/${id}`, data); }
  eliminar(id: string): Observable<{ mensaje: string }> { return this.http.delete<{ mensaje: string }>(`${this.url}/${id}`); }
}
