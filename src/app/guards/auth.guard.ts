import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AlertService } from '../services/alert.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const alertSerivce = inject(AlertService);

  if(authService.isLoggedId()){
    return true;
  }

  alertSerivce.showWarning('Bạn cần phải đăng nhập để truy cập vào trang này!')
  inject(Router).navigate(['/']);
  return false;
};
