import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-producto-list',
  templateUrl: './producto-list.component.html',
})
export class ProductoListComponent implements OnInit {
  productos: Producto[] = [];
  categorias: string[] = [];
  buscar = '';
  categoria = '';
  mensaje = '';
  error = '';

  constructor(
    private productoService: ProductoService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargar();
  }

  // pide los productos al backend usando la busqueda y el filtro actuales
  cargar(): void {
    const params: Record<string, string> = {};
    if (this.buscar.trim()) {
      params['buscar'] = this.buscar.trim();
    }
    if (this.categoria) {
      params['categoria'] = this.categoria;
    }

    this.productoService.obtenerTodos(params).subscribe({
      next: (datos) => (this.productos = datos),
      error: () => (this.error = 'No se pudieron cargar los productos'),
    });
  }

  // saca la lista de categorias para el select (se hace una sola vez)
  cargarCategorias(): void {
    this.productoService.obtenerTodos().subscribe({
      next: (datos) => {
        this.categorias = [...new Set(datos.map((p) => p.categoria))];
      },
    });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.categoria = '';
    this.cargar();
  }

  eliminar(producto: Producto): void {
    if (!producto._id) return;
    const confirmado = confirm(`¿Seguro que deseas eliminar "${producto.nombre}"?`);
    if (!confirmado) return;

    this.productoService.eliminar(producto._id).subscribe({
      next: (resp) => {
        this.mensaje = resp.mensaje;
        this.error = '';
        this.cargar(); // actualiza la lista
        this.cargarCategorias();
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'Error al eliminar';
        this.mensaje = '';
      },
    });
  }
}
