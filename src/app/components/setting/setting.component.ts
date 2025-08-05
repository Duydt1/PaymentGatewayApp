import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { IApiResponse } from '../../model/interface/master';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Setting } from '../../model/class/Setting';
import { Bank } from '../../model/class/Bank';
import { AlertService } from '../../services/alert.service';
import { CommonModule } from '@angular/common';
import { FilterRequest } from '../../model/class/Filter';
import { filter } from 'rxjs';

@Component({
  selector: 'app-setting',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './setting.component.html',
  styleUrl: './setting.component.css'
})
export class SettingComponent implements OnInit{
  isFormVisible= signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  masterService = inject(MasterService);
  bankList = signal<Bank[]>([]);
  settingList = signal<Setting[]>([]);
  objSetting: Setting = new Setting();
  alertService = inject(AlertService);
  totalItems: number = 0;
  filterRequest: FilterRequest = new FilterRequest();

  ngOnInit(): void {
    this.getSettings();
  }


  getSettings(){
    this.masterService.getAllSettings(this.filterRequest).subscribe((res:IApiResponse)=>{
      if(res.isSuccess){
        this.settingList.set(res.data);
        this.totalItems = res.totalItems;
      }
    });
  };

  onFilterChange(): void {
    this.filterRequest.page = 1;  // Reset về trang đầu tiên
    this.getSettings();  // Gọi API ngay lập tức
  }

  onCreate() {
    this.masterService.createSetting(this.objSetting).subscribe({
      next: (res) =>{
        if(res.isSuccess){
          this.alertService.showSuccess('Cấu hình đã được tạo!');
          this.onClose();
          this.getSettings();
        }else{
          this.alertService.showError('Tạo cấu hình thất bại. '+ res.message);
        }
      },
      error: (error) =>{
        this.alertService.showError('Có lỗi trong quá trình tạo thông tin cấu hình. ');
      }
    }
    );
  }
  onUpdate() {
    this.masterService.updateSetting(this.objSetting).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('Cấu hình đã được cập nhật!');
            this.onClose();
            this.getSettings();
          }else{
            this.alertService.showError('Cập nhật cấu hình thất bại. '+ res.message);
          }
        },
        (error) => {
          this.alertService.showError('Có lỗi trong quá trình cập nhật thông tin cấu hình. ');
        }
    );
  }
  onClose(){
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
  }
  onEdit(data: Setting){
    this.objSetting = data;
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }

  async onDelete(id: string){
    const confirmed = await this.alertService.confirmAction(
      'Bạn có chắc chắn muốn xóa?',
      'Hành động này không thể hoàn tác!'
    );
    if(confirmed){
      this.masterService.deleteSetting(id).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('Cấu hình đã được xóa!');
            this.onClose();
            this.getSettings();
          }else{
            this.alertService.showError("Xóa cấu hình thất bại. " + res.message);
          }
        },
        (error) => {
          this.alertService.showError('Có lỗi trong quá trình xóa thông tin cấu hình. ');
        }
    );
    }
  }

}
