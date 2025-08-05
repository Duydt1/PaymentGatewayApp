import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { IApiResponse } from '../../model/interface/master';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransactionLog } from '../../model/class/TransactionLog';
import { Bank } from '../../model/class/Bank';
import { AlertService } from '../../services/alert.service';
import { CommonModule } from '@angular/common';
import { FilterRequest } from '../../model/class/Filter';
import { filter } from 'rxjs';

@Component({
  selector: 'app-transaction-log',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './transaction-log.component.html',
  styleUrl: './transaction-log.component.css'
})
export class TransactionLogComponent implements OnInit{
  isFormVisible= signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  masterService = inject(MasterService);
  bankList = signal<Bank[]>([]);
  transactionLogList = signal<TransactionLog[]>([]);
  objTransactionLog: TransactionLog = new TransactionLog();
  alertService = inject(AlertService);
  totalItems: number = 0;
  filterRequest: FilterRequest = new FilterRequest();

  ngOnInit(): void {
    this.getTransactionLogs();
  }


  getTransactionLogs(){
    this.masterService.getAllTransactionLogs(this.filterRequest).subscribe((res:IApiResponse)=>{
      if(res.isSuccess){
        this.transactionLogList.set(res.data);
        this.totalItems = res.totalItems;
      }
    });
  };

  onFilterChange(): void {
    this.filterRequest.page = 1;  // Reset về trang đầu tiên
    this.getTransactionLogs();  // Gọi API ngay lập tức
  }

  onClose(){
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
  }
  onEdit(data: TransactionLog){
    this.objTransactionLog = data;
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }

  openModal(data: TransactionLog){
    const modal = document.getElementById("secretKeyTransactionLog");
    if(modal != null){
      this.objTransactionLog = data;
      modal.style.display = "block";
    }
  }
  closeModal(){
    const modal = document.getElementById("secretKeyTransactionLog");
    if(modal != null){
      modal.style.display = "none"
    }
  }
}
