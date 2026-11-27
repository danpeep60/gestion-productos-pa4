import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductoListComponent } from './components/producto-list/producto-list.component';
import { ProductoFormComponent } from './components/producto-form/producto-form.component';
import { PedidoListComponent } from './components/pedido-list/pedido-list.component';
import { PedidoDetalleComponent } from './components/pedido-detalle/pedido-detalle.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard, adminGuard } from './guards/auth.guard';

// todas las rutas privadas exigen sesion y rol admin
const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: DashboardComponent, canActivate: [authGuard, adminGuard] },
  { path: 'productos', component: ProductoListComponent, canActivate: [authGuard, adminGuard] },
  { path: 'productos/nuevo', component: ProductoFormComponent, canActivate: [authGuard, adminGuard] },
  { path: 'productos/editar/:id', component: ProductoFormComponent, canActivate: [authGuard, adminGuard] },
  { path: 'pedidos', component: PedidoListComponent, canActivate: [authGuard, adminGuard] },
  { path: 'pedidos/:id', component: PedidoDetalleComponent, canActivate: [authGuard, adminGuard] },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
