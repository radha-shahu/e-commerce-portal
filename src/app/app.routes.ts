import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout').then((c) => c.MainLayout),
    children: [
        {
            path: '',
            redirectTo: 'home', pathMatch: 'full'
        },
        {
        path: 'home',
        loadComponent: () =>
          import('./features/home/home-component/home-component').then((c) => c.HomeComponent),
         },
    ],
  },
  {
    path : 'products',
    loadComponent: () => import('./shared/components/product-card/product-card').then(c=>c.ProductCard)
  }
];
