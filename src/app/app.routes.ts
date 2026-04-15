import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./modules/admin/admin-module').then(m => m.AdminModule)
  },
  {
    path: 'visitante',
    loadChildren: () => import('./modules/visitante/visitante-module').then(m => m.VisitanteModule)
  },
  {
    // Ruta por defecto: Redirige a visitante al abrir la app
    path: '',
    redirectTo: 'visitante',
    pathMatch: 'full'
  },
  {
    // Ruta comodín: Si el usuario escribe cualquier cosa mal, lo manda a inicio
    path: '**',
    redirectTo: 'visitante'
  }
];