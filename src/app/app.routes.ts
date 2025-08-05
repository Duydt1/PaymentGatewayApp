import { Routes } from "@angular/router";
import { LoginComponent } from "./components/login/login.component";
import { LayoutComponent } from "./components/layout/layout.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { MerchantComponent } from "./components/merchant/merchant.component";
import { BankComponent } from "./components/bank/bank.component";
import { OrderComponent } from "./components/order/order.component";
import { AccountComponent } from "./components/account/account.component";
import { authGuard } from "./guards/auth.guard";
import { roleGuard } from "./guards/role.guard";
import { UserComponent } from "./components/user/user.component";
import { RoleComponent } from "./components/role/role.component";
import { TemplateComponent } from "./components/template/template.component";
import { PaymentAccountComponent } from "./components/payment-account/payment-account.component";
import { SettingComponent } from "./components/setting/setting.component";
import { TransactionLogComponent } from "./components/transaction-log/transaction-log.component";
import { UnpaidOrderComponent } from "./components/unpaid-order/unpaid-order.component";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "login",
    pathMatch: "full",
  },
  {
    path: "login",
    component: LoginComponent,
  },
  {
    path: "",
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: "dashboard",
        component: DashboardComponent,
      },
      {
        path: "merchant",
        component: MerchantComponent,
        canActivate: [roleGuard],
        data: {
          roles: ["Admin"],
        },
      },
      {
        path: "bank",
        component: BankComponent,
      },
      {
        path: "order",
        component: OrderComponent,
      },
      {
        path: "unpaid-order",
        component: UnpaidOrderComponent,
      },
      {
        path: "transaction-log",
        component: TransactionLogComponent,
      },
      {
        path: "user",
        component: UserComponent,
        canActivate: [roleGuard],
        data: {
          roles: ["Admin"],
        },
      },
      {
        path: "role",
        component: RoleComponent,
        canActivate: [roleGuard],
        data: {
          roles: ["Admin"],
        },
      },
      {
        path: "setting",
        component: SettingComponent,
        canActivate: [roleGuard],
        data: {
          roles: ["Admin"],
        },
      },
      {
        path: "account/:id",
        component: AccountComponent,
        canActivate: [authGuard],
      },
      {
        path: "payment-account",
        component: PaymentAccountComponent,
        canActivate: [authGuard],
      },
      {
        path: "template",
        component: TemplateComponent
      },
    ],
  },
];
