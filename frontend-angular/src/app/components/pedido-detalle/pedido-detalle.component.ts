import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Pedido } from '../../models/pedido';
import { PedidoService } from '../../services/pedido.service';

@Component({
  selector: 'app-pedido-detalle',
  templateUrl: './pedido-detalle.component.html',
})
export class PedidoDetalleComponent implements OnInit {
  pedido: Pedido | null = null;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private pedidoService: PedidoService
  ) {}

  ngOnInit(): void {
    // el id viene en la ruta /pedidos/:id
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.pedidoService.obtenerPorId(id).subscribe({
      next: (datos) => (this.pedido = datos),
      error: (err) => (this.error = err.error?.mensaje || 'No se pudo cargar el pedido'),
    });
  }
}
