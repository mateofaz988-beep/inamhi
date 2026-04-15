import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';

// Importamos el componente que se mostrará en esta ruta

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    // Ruta por defecto del módulo admin (ej: al entrar a /admin)
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }