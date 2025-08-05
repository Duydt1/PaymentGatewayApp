import {
  HttpClient,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpParams,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { IApiResponse, LoginRequest } from "../model/interface/master";
import { Merchant } from "../model/class/Merchant";
import { Terminal } from "../model/class/Terminal";
import { Bank } from "../model/class/Bank";
import { Order } from "../model/class/Order";
import { environment } from "../../environments/environment";
import { User } from "../model/class/User";
import { Role } from "../model/class/Role";
import { FilterRequest } from "../model/class/Filter";
import { PaymentAccount } from "../model/class/PaymentAccount";
import { Setting } from "../model/class/Setting";

@Injectable({
  providedIn: "root",
})
export class MasterService {
  constructor(private http: HttpClient) {}
  apiUrl: string = environment.apiUrl;

  //User
  getAllUsers(page: number, pageSize: number): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(this.apiUrl + "Users");
  }
  getUserDetail(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(this.apiUrl + "Users/Detail");
  }
  createUser(obj: User): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "Users", obj);
  }
  updateUser(obj: User): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(this.apiUrl + "Users/" + obj.id, obj);
  }
  deleteUser(id: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(this.apiUrl + "Users/" + id);
  }

  //Role
  getAllRoles(page: number, pageSize: number): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(this.apiUrl + "Roles");
  }
  getRoleDetail(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(this.apiUrl + "Roles/Detail");
  }
  createRole(obj: Role): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "Roles", obj);
  }
  updateRole(obj: Role): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(this.apiUrl + "Roles/" + obj.id, obj);
  }
  deleteRole(id: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(this.apiUrl + "Roles/" + id);
  }
  //Merchant
  getAllMerchants(filter: FilterRequest): Observable<IApiResponse> {
    const params = new HttpParams({ fromObject: filter as any });
    return this.http.get<IApiResponse>(this.apiUrl + "Merchants", { params });
  }

  createMerchant(obj: Merchant): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "Merchants", obj);
  }

  syncToMBMerchant(obj: Merchant): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(
      this.apiUrl + "Merchants/SyncToMb",
      obj
    );
  }

  addSecretKey(obj: Merchant): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(
      this.apiUrl + "Merchants/AddMerchantSecretKey",
      obj
    );
  }

  updateMerchant(obj: Merchant): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(
      this.apiUrl + "Merchants/" + obj.id,
      obj
    );
  }

  deleteMerchant(id: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(this.apiUrl + "Merchants/" + id);
  }

  //Bank
  getAllBanks(filter: FilterRequest): Observable<IApiResponse> {
    const params = new HttpParams({ fromObject: filter as any });
    return this.http.get<IApiResponse>(this.apiUrl + "Banks", { params });
  }

  createBank(obj: Bank): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "Banks", obj);
  }

  updateBank(obj: Bank): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(this.apiUrl + "Banks/" + obj.id, obj);
  }

  deleteBank(id: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(this.apiUrl + "Banks/" + id);
  }

  //Payment Account
  getAllPaymentAccounts(filter: FilterRequest): Observable<IApiResponse> {
    const params = new HttpParams({ fromObject: filter as any });
    return this.http.get<IApiResponse>(this.apiUrl + "PaymentAccounts", { params });
  }

  createPaymentAccount(obj: PaymentAccount): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "PaymentAccounts", obj);
  }

  updatePaymentAccount(obj: PaymentAccount): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(this.apiUrl + "PaymentAccounts/" + obj.id, obj);
  }

  deletePaymentAccount(id: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(this.apiUrl + "PaymentAccounts/" + id);
  }


  //Order
  getAllOrders(filter: FilterRequest): Observable<IApiResponse> {
    const params = new HttpParams({ fromObject: filter as any });

    return this.http.get<IApiResponse>(this.apiUrl + "Orders", { params });
  }

  createOrder(obj: Order): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "Orders", obj);
  }

  updateOrderStatus(orderId: string, status: number): Observable<IApiResponse> {
    var url =  this.apiUrl + 'Orders/UpdateOrderStatus/' + orderId;
    return this.http.post<IApiResponse>(url, {}, {params:{status: status}});
  }

  updateOrder(obj: Order): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(this.apiUrl + "Orders/" + obj.id, obj);
  }

  deleteOrder(id: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(this.apiUrl + "Orders/" + id);
  }

  generateQrCodeOrder(id: string): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(
      this.apiUrl + "Orders/GenerateQrCode/" + id
    );
  }

  checkQrCodeOrder(id: string): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(this.apiUrl + "Orders/CheckOrder/" + id);
  }

  printPdf(id: string): Observable<Blob> {
    return this.http.get(this.apiUrl + "Orders/pdf/" + id, {responseType: 'blob'});
  }

  //Unpaid-Order
  getAllUnpaidOrders(filter: FilterRequest): Observable<IApiResponse> {
    const params = new HttpParams({ fromObject: filter as any });

    return this.http.get<IApiResponse>(this.apiUrl + "UnpaidOrders", { params });
  }


  //Order detail
  getOrderDetails(id: string): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(
      this.apiUrl + "OrderDetails/GetListByOrderId/" + id
    );
  }

  //Setting
  getAllSettings(filter: FilterRequest): Observable<IApiResponse> {
    const params = new HttpParams({ fromObject: filter as any });
    return this.http.get<IApiResponse>(this.apiUrl + "Settings", { params });
  }

  createSetting(obj: Setting): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "Settings", obj);
  }

  updateSetting(obj: Setting): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(this.apiUrl + "Settings/" + obj.id, obj);
  }

  deleteSetting(id: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(this.apiUrl + "Settings/" + id);
  }

  //TransactionLog
  getAllTransactionLogs(filter: FilterRequest): Observable<IApiResponse> {
    const params = new HttpParams({ fromObject: filter as any });
    return this.http.get<IApiResponse>(this.apiUrl + "TransactionLogs", { params });
  }

  //Template
  getReceiptTemplate(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(
      this.apiUrl + "ReceiptTemplate/Template"
    );
  }
}
