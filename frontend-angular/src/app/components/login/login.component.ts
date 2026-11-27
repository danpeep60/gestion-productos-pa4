import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  form: FormGroup;
  error = '';
  cargando = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  entrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando = true;
    this.error = '';
    const { email, password } = this.form.value;

    this.auth.login(email, password).subscribe({
      next: () => {
        // este panel es solo para administradores
        if (!this.auth.esAdmin()) {
          this.auth.logout();
          this.error = 'Este panel es solo para administradores';
          this.cargando = false;
          return;
        }
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'No se pudo iniciar sesión';
        this.cargando = false;
      },
    });
  }
}