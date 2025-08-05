import { AfterViewInit, Component, ElementRef, inject, Input, model, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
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
declare var DataTable: any;

@Component({
  selector: 'app-order',
  imports: [RouterLink, FormsModule, QRCodeComponent, CommonModule, NgxPaginationModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit {

  countdownDisplay: string = '';
  private countdownTime: number = 0;
  private countdownInterval: any;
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
    this.resetTimeOut();
    this.getOrders();
  }

  private resetTimeOut(){
    this.countdownTime = 120;
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0]; // Lấy phần YYYY-MM-DD
  }

  onFilterChange(): void {
    this.filterRequest.page = 1;  // Reset về trang đầu tiên
    this.getOrders();  // Gọi API ngay lập tức
  }

  startCountdown() {
    this.updateDisplay();
    this.countdownInterval = setInterval(() => {
      if(this.countdownTime > 0) {
        this.countdownTime--;
        this.updateDisplay();
      } else {
        clearInterval(this.countdownInterval);
        this.alertService.showWarning('Order timeout.');
        this.resetTimeOut();
        this.closeQrCodeModal();
      }
    }, 1000);
  }

  updateDisplay() {
    const minutes = Math.floor(this.countdownTime / 60);
    const seconds = this.countdownTime % 60;
    this.countdownDisplay =
    (minutes < 10 ? '0' + minutes : minutes) + ':' +
    (seconds < 10 ? '0' + seconds : seconds);
  }

  getOrders() {
    this.masterService.getAllOrders(this.filterRequest).subscribe((res: IApiResponse) => {
      if(res.isSuccess){
        this.orderList.set(res.data);
        this.totalItems = res.totalItems;
      }
    });
  }

  changePage(page: number): void {
    this.filterRequest.page = page;
    this.getOrders();
  }

  onCreate() {
    this.masterService.createOrder(this.objOrder).subscribe(
      (res: IApiResponse) => {
        if(res.isSuccess){
          this.alertService.showSuccess('Đơn hàng đã được tạo!');
          this.onClose();
          this.getOrders();
        }else{
          this.alertService.showError('Tạo đơn hàng thất bại. '+ res.message);
        }
      },
      (error) => {
        this.alertService.showError('Có lỗi trong quá trình tạo đơn hàng.');
      }
    );
  }

  onUpdate() {
    this.masterService.updateOrder(this.objOrder).subscribe(
      (res: IApiResponse) => {
        if(res.isSuccess){
          this.alertService.showSuccess('Đơn hàng đã được cập nhật!');
          this.onClose();
          this.getOrders();
        }else{
          this.alertService.showError('Cập nhật đơn hàng thất bại. '+ res.message);
        }
      },
      (error) => {
        this.alertService.showError('Có lỗi trong quá trình cập nhật đơn hàng.');
      }
    );
  }

  onCalTotal(){
    this.objOrderDetail.total = this.objOrderDetail.price * this.objOrderDetail.quantity;
    this.objOrderDetail.discountAmount = this.objOrderDetail.total * this.objOrderDetail.discountPercent / 100;
    this.objOrderDetail.totalAfterDiscount = this.objOrderDetail.total - this.objOrderDetail.discountAmount;
  }

  onClose() {
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
    this.objOrder = new Order(); // Reset form data
  }

  onEdit(order: Order) {
    this.objOrder = order;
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

  async onDelete(id: string) {
    const confirmed = await this.alertService.confirmAction(
      'Bạn có chắc chắn muốn xóa?',
      'Hành động này không thể hoàn tác!'
    );
    if (confirmed) {
      this.masterService.deleteOrder(id).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('Đơn hàng đã được xóa!');
            this.onClose();
            this.getOrders();
          }else{
            this.alertService.showError("Xóa đơn hàng thất bại. " + res.message);
          }
        },
        (error) => {
          this.alertService.showError("Có lỗi trong quá trình xóa đơn hàng. ");
        }
      );
    }
  }

  async onPrintPDF(id: string) {
    this.masterService.printPdf(id).subscribe(
      (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hoa_don_${id}.pdf`;
        a.click();
        URL.revokeObjectURL(url);

        this.alertService.showSuccess('Tạo file PDF thành công');
      },
      (error) => {
        this.alertService.showError("Tạo file PDF thất bại.");
      }
    );
  }
  updateOrderTotals() {
    this.objOrder.transactionAmount = this.objOrder.details.reduce(
      (sum, detail) => sum + detail.total,
      0
    );

    this.objOrder.discountAmount = this.objOrder.details.reduce(
      (sum, detail) => sum + (detail.discountAmount || 0),
      0
    );
  }

  addOrderDetail() {
    if (!this.objOrder.details) {
      this.objOrder.details = [];
    }
    this.objOrder.details.push({ ...this.objOrderDetail });
    this.updateOrderTotals();
    this.objOrderDetail = new OrderDetail();
  }

  updateDetail(index: number, updatedDetail: OrderDetail) {
    this.detailIndex = index;
    this.isUpdateDetail.set(true);
    this.objOrderDetail = updatedDetail;
  }

  onUpdateOrderDetail(){
    this.objOrder.details[this.detailIndex] = { ...this.objOrderDetail };
    this.updateOrderTotals();
    this.isUpdateDetail.set(false);
    this.objOrderDetail = new OrderDetail();
  }

  removeOrderDetail(index: number) {
    this.objOrder.details.splice(index, 1);
    this.updateOrderTotals();
  }
  onCheckOrder(id: string){
    this.masterService.checkQrCodeOrder(id).subscribe((res: IApiResponse)=>{
      if(res.isSuccess){
        if (res.data != "Unknown") {
          this.alertService.showSuccess('Giao dịch thành công!');
          this.getOrders();
          this.closeQrCodeModal();
          clearInterval(this.countdownInterval);
        } else {
          setTimeout(() => this.onCheckOrder(id), 1500);
        }
      }else{
        setTimeout(() => this.onCheckOrder(id), 1500);
      }
    })
  }

  checkQrCodeStatus(id: string){
    this.masterService.checkQrCodeOrder(id).subscribe((res: IApiResponse)=>{
      if(res.isSuccess){
        this.alertService.showSuccess('Giao dịch đã được thanh toán thành công');
      }else{
        this.alertService.showWarning('Giao dịch chưa được hoàn tất');
      }
    })
  }

  openQrCodeModal(item: Order){
    const modal = document.getElementById("qrCodeModal");
    if(modal != null){
      modal.style.display = "block";

      this.masterService.generateQrCodeOrder(item.id).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.qrCode = res.data;
            this.qrCode.billNumber = item.billNumber;
            this.qrCode.amount = item.transactionAmount;
            this.startCountdown();
            this.onCheckOrder(item.id);
          }else{
            this.alertService.showError('Tạo mã QrCode thất bại. ' + res.message);
            this.closeQrCodeModal();
          }
        }
      );
    }
  }
  closeQrCodeModal(){
    const modal = document.getElementById("qrCodeModal");
    if(modal != null){
      modal.style.display = "none"
    }
  }
}


