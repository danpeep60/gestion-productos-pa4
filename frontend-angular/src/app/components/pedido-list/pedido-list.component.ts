import { Component, OnInit } from '@angular/core';
import { Pedido, ESTADOS_PEDIDO } from '../../models/pedido';
import { PedidoService } from '../../services/pedido.service';

@Component({
  selector: 'app-pedido-list',
  templateUrl: './pedido-list.component.html',
})
export class PedidoListComponent implements OnInit {
  pedidos: Pedido[] = [];
  estados = ESTADOS_PEDIDO;
  mensaje = '';
  error = '';

  constructor(private pedidoService: PedidoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.pedidoService.obtenerTodos().subscribe({
      next: (datos) => (this.pedidos = datos),
      error: () => (this.error = 'No se pudieron cargar los pedidos'),
    });
  }

  // se llama cuando el admin elige otro estado en el select
  cambiarEstado(pedido: Pedido, estado: string): void {
    this.pedidoService.cambiarEstado(pedido._id, estado).subscribe({
      next: () => {
        pedido.estado = estado;
        this.mensaje = 'Estado del pedido actualizado';
        this.error = '';
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'No se pudo cambiar el estado';
        this.mensaje = '';
        this.cargar();
      },
    });
  }
}
