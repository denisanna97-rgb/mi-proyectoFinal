import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'recetas',
        loadComponent: () => import('../recetas/recetas.page').then((m) => m.RecetasPage),
      },
      {
        path: 'categorias',
        loadComponent: () => import('../categorias/categorias.page').then((m) => m.CategoriasPage),
      },
      {
        path: 'favoritos',
        loadComponent: () => import('../favoritos/favoritos.page').then((m) => m.FavoritosPage),
      },
      {
        path: '',
        redirectTo: '/tabs/recetas',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/recetas',
    pathMatch: 'full',
  },
];
