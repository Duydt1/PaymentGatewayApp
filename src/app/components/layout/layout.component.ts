import { Component, inject, OnInit } from "@angular/core";
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { CommonModule } from "@angular/common";
import { AlertService } from "../../services/alert.service";
@Component({
  selector: "app-admin",
  imports: [RouterLink, RouterOutlet, CommonModule],
  templateUrl: "./layout.component.html",
  styleUrl: "./layout.component.css",
})
export class LayoutComponent implements OnInit {
  authService = inject(AuthService);
  router = inject(Router);
  alertService = inject(AlertService);
  ngOnInit(): void {}

  isLoggedIn() {
    return this.authService.isLoggedId();
  }

  onLogout() {
    this.authService.logout();
    this.alertService.showSuccess("Đăng xuất thành công!");
    this.router.navigateByUrl("login");
  }
}
