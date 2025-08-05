import { Component, inject, OnInit, signal } from '@angular/core';
import { MasterService } from '../../services/master.service';
import { PaymentAccount } from '../../model/class/PaymentAccount';
import { IApiResponse } from '../../model/interface/master';
import { FilterRequest } from '../../model/class/Filter';
import { Bank } from '../../model/class/Bank';
import { AlertService } from '../../services/alert.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment-account',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './payment-account.component.html',
  styleUrl: './payment-account.component.css'
})
export class PaymentAccountComponent  implements OnInit{
  isFormVisible= signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  masterService = inject(MasterService);
  paymentAccountList = signal<PaymentAccount[]>([]);
  objPaymentAccount: PaymentAccount = new PaymentAccount();
  filterRequest: FilterRequest = new FilterRequest();
  bankList = signal<Bank[]>([]);
  totalItems: number = 0;
  alertService = inject(AlertService);

  ngOnInit(): void {
    this.getPaymentAccounts();
    this.getBanks();
  }

  onFilterChange(): void {
    this.filterRequest.page = 1;
    this.getPaymentAccounts();
  }

  getBanks(){
    var filter = new FilterRequest();
    filter.page = 1;
    filter.pageSize = 1000;
    this.masterService.getAllBanks(filter).subscribe((res:IApiResponse)=>{
      if(res.isSuccess){
        this.bankList.set(res.data);
      }
    });

  }
  getPaymentAccounts(){
    this.masterService.getAllPaymentAccounts(this.filterRequest).subscribe((res:IApiResponse)=>{
      if(res.isSuccess){
        this.paymentAccountList.set(res.data);
        this.totalItems = res.totalItems;
      }
    });

  }
  onCreate() {
    this.masterService.createPaymentAccount(this.objPaymentAccount).subscribe({
      next: (res) =>{
        if(res.isSuccess){
          this.alertService.showSuccess('Tài khoản ngân hàng đã được tạo!');
          this.onClose();
          this.getPaymentAccounts();
        }else{
          this.alertService.showError('Tạo tài khoản ngân hàng thất bại. '+ res.message);
        }
      },
      error: (error) =>{
        this.alertService.showError('Có lỗi trong quá trình tạo thông tin tài khoản ngân hàng. ');
      }
    }
    );
  }
  onUpdate() {
    this.masterService.updatePaymentAccount(this.objPaymentAccount).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('Tài khoản ngân hàng đã được cập nhật!');
            this.onClose();
            this.getPaymentAccounts();
          }else{
            this.alertService.showError('Cập nhật tài khoản ngân hàng thất bại. '+ res.message);
          }
        },
        (error) => {
          this.alertService.showError('Có lỗi trong quá trình cập nhật thông tin tài khoản ngân hàng. ');
        }
    );
  }
  onClose(){
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
  }
  onEdit(data: PaymentAccount){
    this.objPaymentAccount = data;
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }

  async onDelete(id: string){
    const confirmed = await this.alertService.confirmAction(
      'Bạn có chắc chắn muốn xóa?',
      'Hành động này không thể hoàn tác!'
    );
    if(confirmed){
      this.masterService.deletePaymentAccount(id).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('Tài khoản ngân hàng đã được xóa!');
            this.onClose();
            this.getPaymentAccounts();
          }else{
            this.alertService.showError("Xóa tài khoản ngân hàng thất bại. " + res.message);
          }
        },
        (error) => {
          this.alertService.showError('Có lỗi trong quá trình xóa thông tin tài khoản ngân hàng. ');
        }
    );
    }
  }

}
