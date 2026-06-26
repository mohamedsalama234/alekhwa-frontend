import { Routes } from '@angular/router';
import { Home } from './features/public/home/home';
import { PublicLayout } from './features/public/public-layout/public-layout';
import { About } from './features/public/about/about';
import { Products } from './features/public/products/products';
import { Login } from './features/admin/login/login';
import { authGuard } from './core/guards/auth.guard';
import { Dashboard } from './features/admin/dashboard/dashboard';
import { NotFound } from './features/public/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home },
      { path: 'products', component: Products },
      { path: 'about', component: About },
    ]
  },
  {
    path: 'admin/login',
    component: Login
  },
  {
    path: 'admin/dashboard',
    component: Dashboard,
    canActivate: [authGuard]   // <-- هنا بنحط الحارس
  },
  { path: '**', component: NotFound }
];
