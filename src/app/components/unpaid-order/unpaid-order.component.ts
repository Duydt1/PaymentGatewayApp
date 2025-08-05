import { AfterViewInit, Component, ElementRef, inject, Input, model, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IApiResponse } from '../../model/interface/master';
import { Order, OrderDetail } from '../../model/class/Order';
import { MasterService } from '../../services/master.service';
import { QRCodeComponent } from 'angularx-qrcode';
import { AlertService } from '../../services/alert.service';
import { FilterRequest } from '../../model/class/Filter';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { QrCode } from '../../model/class/QrCode';

@Component({
  selector: 'app-unpaid-order',
  imports: [FormsModule, CommonModule, NgxPaginationModule],
  templateUrl: './unpaid-order.component.html',
  styleUrl: './unpaid-order.component.css'
})
export class UnpaidOrderComponent implements OnInit {

  countdownDisplay: string = '';
  detailIndex = 0;
  isFormVisible = signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  isUpdateDetail = signal<boolean>(false);
  masterService = inject(MasterService);
  orderList = signal<Order[]>([]);
  objOrder: Order = new Order();
  objOrderDetail: OrderDetail = new OrderDetail();
  orderDetailList = signal<OrderDetail[]>([]);
  qrCode : QrCode = new QrCode() ;
  alertService = inject(AlertService);
  totalItems: number = 0;
  filterRequest: FilterRequest = new FilterRequest();


  @Input() amount: number = 0;
  @Input() receiver: string = "";
  @Input() branch: string = "";
  @Input() paymentCode: string = "";
  @Input() status: string = "Chờ thanh toán";
  ngOnInit(): void {
    const today = new Date();
    const nextMonth = new Date(today);
    nextMonth.setMonth(today.getMonth() + 1);
    this.filterRequest.fromDate = this.formatDate(today);
    this.filterRequest.toDate = this.formatDate(nextMonth);
    this.getUnpaidOrders();
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0]; // Lấy phần YYYY-MM-DD
  }

  onFilterChange(): void {
    this.filterRequest.page = 1;  // Reset về trang đầu tiên
    this.getUnpaidOrders();  // Gọi API ngay lập tức
  }


  getUnpaidOrders() {
    this.masterService.getAllUnpaidOrders(this.filterRequest).subscribe((res: IApiResponse) => {
      if(res.isSuccess){
        this.orderList.set(res.data);
        this.totalItems = res.totalItems;
      }
    });
  }

  changePage(page: number): void {
    this.filterRequest.page = page;
    this.getUnpaidOrders();
  }

  onUpdate() {
    this.masterService.updateOrder(this.objOrder).subscribe(
      (res: IApiResponse) => {
        if(res.isSuccess){
          this.alertService.showSuccess('Đơn hàng đã được cập nhật!');
          this.onClose();
          this.getUnpaidOrders();
        }else{
          this.alertService.showError('Cập nhật đơn hàng thất bại. '+ res.message);
        }
      },
      (error) => {
        this.alertService.showError('Có lỗi trong quá trình cập nhật đơn hàng.');
      }
    );
  }

  onClose() {
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
    this.objOrder = new Order(); // Reset form data
  }

  onEdit(order: Order) {
    this.objOrder = order;
    this.objOrder.details = [];
    this.masterService.getOrderDetails(order.id).subscribe(
     (res: IApiResponse) => {
        if(res.isSuccess){
          this.objOrder.details = res.data;
        }else{
          this.alertService.showError('Lỗi: '+ res.message);
        }
      },

    );
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }
}


