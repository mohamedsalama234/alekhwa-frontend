import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../Services/auth';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn() && authService.isAdmin()) {
    return true; // مسموح يدخل
  }

  router.navigate(['/admin/login']);
  return false; // ممنوع، تم تحويله لصفحة الدخول
};
