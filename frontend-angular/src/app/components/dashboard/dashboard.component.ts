import { Component, OnInit } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Producto } from '../../models/producto';
import { ResumenDashboard } from '../../models/dashboard';
import { ProductoService } from '../../services/producto.service';
import { DashboardService } from '../../services/dashboard.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  resumen: ResumenDashboard = { usuarios: 0, productos: 0, pedidos: 0, pendientes: 0 };
  recientes: Producto[] = [];
  error = '';

  constructor(
    private dashboardService: DashboardService,
    private productoService: ProductoService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private async cargarDatos(): Promise<void> {
    try {
      // las cantidades vienen del backend (usuarios, productos, pedidos)
      this.resumen = await firstValueFrom(this.dashboardService.obtenerResumen());

      // los ultimos productos registrados
      const productos = await firstValueFrom(this.productoService.obtenerTodos());
      this.recientes = productos.slice(0, 5);
    } catch {
      this.error = 'No se pudo conectar con el servidor';
    }
  }
}
