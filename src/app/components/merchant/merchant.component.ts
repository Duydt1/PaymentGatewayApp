import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { IApiResponse } from '../../model/interface/master';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Merchant } from '../../model/class/Merchant';
import { Bank } from '../../model/class/Bank';
import { AlertService } from '../../services/alert.service';
import { CommonModule } from '@angular/common';
import { FilterRequest } from '../../model/class/Filter';
import { filter } from 'rxjs';

@Component({
  selector: 'app-merchant',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './merchant.component.html',
  styleUrl: './merchant.component.css'
})
export class MerchantComponent implements OnInit{
  isFormVisible= signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  masterService = inject(MasterService);
  bankList = signal<Bank[]>([]);
  merchantList = signal<Merchant[]>([]);
  objMerchant: Merchant = new Merchant();
  alertService = inject(AlertService);
  totalItems: number = 0;
  filterRequest: FilterRequest = new FilterRequest();

  ngOnInit(): void {
    this.getBanks();
    this.getMerchants();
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

  getMerchants(){
    this.masterService.getAllMerchants(this.filterRequest).subscribe((res:IApiResponse)=>{
      if(res.isSuccess){
        this.merchantList.set(res.data);
        this.totalItems = res.totalItems;
      }
    });
  };

  onFilterChange(): void {
    this.filterRequest.page = 1;  // Reset về trang đầu tiên
    this.getMerchants();  // Gọi API ngay lập tức
  }

  onCreate() {
    this.masterService.createMerchant(this.objMerchant).subscribe({
      next: (res) =>{
        if(res.isSuccess){
          this.alertService.showSuccess('Cửa hàng đã được tạo!');
          this.onClose();
          this.getMerchants();
        }else{
          this.alertService.showError('Tạo cửa hàng thất bại. '+ res.message);
        }
      },
      error: (error) =>{
        this.alertService.showError('Có lỗi trong quá trình tạo thông tin cửa hàng. ');
      }
    }
    );
  }
  onUpdate() {
    this.masterService.updateMerchant(this.objMerchant).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('Cửa hàng đã được cập nhật!');
            this.onClose();
            this.getMerchants();
          }else{
            this.alertService.showError('Cập nhật cửa hàng thất bại. '+ res.message);
          }
        },
        (error) => {
          this.alertService.showError('Có lỗi trong quá trình cập nhật thông tin cửa hàng. ');
        }
    );
  }
  onClose(){
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
  }
  onEdit(data: Merchant){
    this.objMerchant = data;
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }
  onSyncMB(data: Merchant){
    this.masterService.syncToMBMerchant(data).subscribe(
      (res: IApiResponse) => {
        if(res.isSuccess){
          this.onClose();
          this.getMerchants();
        }else{
          this.alertService.showError('Đồng bộ dữ liệu cửa hàng thất bại. '+ res.message);
        }
      },
      (error) => {
        this.alertService.showError('Có lỗi trong quá trình đồng bộ dữ liệu thông tin cửa hàng. ');
      }

    )
  }
  async onDelete(id: string){
    const confirmed = await this.alertService.confirmAction(
      'Bạn có chắc chắn muốn xóa?',
      'Hành động này không thể hoàn tác!'
    );
    if(confirmed){
      this.masterService.deleteMerchant(id).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('Cửa hàng đã được xóa!');
            this.onClose();
            this.getMerchants();
          }else{
            this.alertService.showError("Xóa cửa hàng thất bại. " + res.message);
          }
        },
        (error) => {
          this.alertService.showError('Có lỗi trong quá trình xóa thông tin cửa hàng. ');
        }
    );
    }
  }
  onAddSecretKey(data: Merchant){
    this.masterService.addSecretKey(data).subscribe((res: IApiResponse) => {
      if(res.isSuccess){
        this.alertService.showSuccess('Thêm secret key thành công!');
        this.closeModal();
      }else{
        this.alertService.showError("Cập nhật thông tin cửa hàng thất bại. " + res.message);
      }
    },
    (error) => {
      this.alertService.showError('Có lỗi trong quá trình cập nhật thông tin cửa hàng. ');
    });
  }
  openModal(data: Merchant){
    const modal = document.getElementById("secretKeyMerchant");
    if(modal != null){
      this.objMerchant = data;
      modal.style.display = "block";
    }
  }
  closeModal(){
    const modal = document.getElementById("secretKeyMerchant");
    if(modal != null){
      modal.style.display = "none"
    }
  }
}
