import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { IApiResponse } from '../../model/interface/master';
import { FormsModule } from '@angular/forms';
import { Bank } from '../../model/class/Bank';
import { FilterRequest } from '../../model/class/Filter';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-bank',
  imports: [RouterLink, FormsModule, CommonModule, NgxPaginationModule],
  templateUrl: './bank.component.html',
  styleUrl: './bank.component.css'
})
export class BankComponent implements OnInit{

  isFormVisible= signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  masterService = inject(MasterService);
  bankList = signal<Bank[]>([]);
  objBank: Bank = new Bank();
  totalItems: number = 0;
  filterRequest: FilterRequest = new FilterRequest();


  ngOnInit(): void {
    this.getBanks();
  }
  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0]; // Lấy phần YYYY-MM-DD
  }
  getBanks(){
    this.masterService.getAllBanks(this.filterRequest).subscribe((res:IApiResponse)=>{
      if(res.isSuccess){
        this.bankList.set(res.data);
        this.totalItems = res.totalItems;
      }
    });

  }
  onFilterChange(): void {
    this.filterRequest.page = 1;  // Reset về trang đầu tiên
    this.getBanks();  // Gọi API ngay lập tức
  }
  changePage(page: number): void {
    this.filterRequest.page = page;
    this.getBanks();
  }
  onCreate() {
    this.masterService.createBank(this.objBank).subscribe(
        (res: IApiResponse) => {
            alert("Bank Created");
            this.onClose();
            this.getBanks();
        },
        (error) => {
            alert('Api Error');
        }
    );
  }
  onUpdate() {
    this.masterService.updateBank(this.objBank).subscribe(
        (res: IApiResponse) => {
            alert("Bank Updated");
            this.onClose();
            this.getBanks();
        },
        (error) => {
            alert('Api Error');
        }
    );
  }
  onClose(){
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
  }
  onEdit(data: Bank){
    this.objBank = data;
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }

  onDelete(id: string){
    const isDelete = confirm("Are you sure want to Delete?")
    if(isDelete){
      this.masterService.deleteBank(id).subscribe(
        (res: IApiResponse) => {
            alert("Bank Deleted");
            this.onClose();
            this.getBanks();
        },
        (error) => {
            alert('Api Error');
        }
    );
    }
  }
}
