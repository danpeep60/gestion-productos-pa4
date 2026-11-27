import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto-form',
  templateUrl: './producto-form.component.html',
})
export class ProductoFormComponent implements OnInit {
  form: FormGroup;
  id: string | null = null;
  mensaje = '';
  error = '';

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    // formulario reactivo con sus validaciones
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      categoria: ['', [Validators.required]],
      precio: [null, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      imagen: [''],
      descripcion: ['', [Validators.maxLength(200)]],
    });
  }

  ngOnInit(): void {
    // si la ruta trae un id, se esta editando
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.productoService.obtenerPorId(this.id).subscribe({
        next: (producto) => this.form.patchValue(producto),
        error: () => (this.error = 'No se pudo cargar el producto'),
      });
    }
  }

  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const producto: Producto = this.form.value;
    const peticion = this.id
      ? this.productoService.actualizar(this.id, producto)
      : this.productoService.crear(producto);

    peticion.subscribe({
      next: () => {
        this.mensaje = this.id ? 'Producto actualizado correctamente' : 'Producto registrado correctamente';
        this.error = '';
        setTimeout(() => this.router.navigate(['/productos']), 1000);
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'Ocurrió un error al guardar';
        this.mensaje = '';
      },
    });
  }
}
