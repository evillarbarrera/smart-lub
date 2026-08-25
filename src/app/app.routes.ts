import { Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';
import { ProductosComponent } from './productos/productos.component';
import { ProductoDetalleComponent } from './producto-detalle/producto-detalle.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'productos/:id', component: ProductoDetalleComponent },
  { path: '**', redirectTo: '' }
];
