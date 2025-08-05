import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { AlertService } from '../services/alert.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const roles = route.data['roles'] as string[];
  const authService = inject(AuthService);
  const alertSerivce = inject(AlertService);
  const router = inject(Router);

  const userRoles = authService.getRoles();
  if(!authService.isLoggedId()){
    router.navigate(['/login']);

    alertSerivce.showWarning("Bạn cần phải đăng nhập để truy cập vào trang này.");

    return false;
  }
  if(roles.some((role)=> userRoles?.includes(role))) return true;

  alertSerivce.showWarning("Bạn không có quyền để truy cập vào trang này.");
  return false;
};
