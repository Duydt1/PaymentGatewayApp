import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';
@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  showPassword: boolean = false;


  objLogin: any = {
    email:'',
    password:''
  };
  router = inject(Router);
  authSerivce = inject(AuthService);
  alertService = inject(AlertService);

  onLogin(){
    this.authSerivce.login(this.objLogin).subscribe({
      next: (res) =>{
        if(res.isSuccess){
          this.alertService.showSuccess('Đăng nhập thành công!');
          this.router.navigateByUrl('dashboard');
        }else{
          this.alertService.showError('Tên đăng nhập hoặc tài khoản không đúng');
        }
      },
      error: (error) =>{
        this.alertService.showError('Tên đăng nhập hoặc tài khoản không đúng');
      }


    });
  }
}
