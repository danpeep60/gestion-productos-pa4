import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pedido } from '../models/pedido';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private url = `${environment.apiUrl}/pedidos`;

  constructor(private http: HttpClient) {}

  // todos los pedidos (solo admin)
  obtenerTodos(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(this.url);
  }

  // detalle de un pedido
  obtenerPorId(id: string): Observable<Pedido> {
    return this.http.get<Pedido>(`${this.url}/${id}`);
  }

  // cambia el estado de un pedido
  cambiarEstado(id: string, estado: string): Observable<Pedido> {
    return this.http.put<Pedido>(`${this.url}/${id}/estado`, { estado });
  }
}
