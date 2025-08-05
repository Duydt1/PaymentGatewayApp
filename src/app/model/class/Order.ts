export class Order {
  id: string;
  code: string;
  name: string;
  status: number;
  statusStr: string;
  terminalId: string;
  transactionAmount: number;
  discountAmount: number;
  billNumber: string;
  qrCode: string;
  referenceLabelCode?: string;
  transactionPurpose?: string;
  createdDate: string;
  details: OrderDetail[] = [];

  constructor() {
    this.id = '';
    this.code = '';
    this.name = '';
    this.status = 0;
    this.statusStr = '';
    this.terminalId = '';
    this.transactionAmount = 0;
    this.discountAmount = 0;
    this.billNumber = '';
    this.qrCode = '';
    this.referenceLabelCode = '';
    this.transactionPurpose = '';
    this.details = [];
    this.createdDate = new Date().toISOString();
  }

}

export class OrderDetail {
  id: string;
  code: string;
  name: string;
  orderId: string;
  productCode: string;
  productName: string;
  quantity: number;
  discountPercent : number;
  price: number;
  unit: string;
  total: number;
  discountAmount: number;
  totalAfterDiscount: number;

  constructor() {
    this.id = '';
    this.code = '';
    this.name = '';
    this.orderId = '';
    this.productCode = '';
    this.productName = '';
    this.quantity = 0;
    this.discountPercent = 0;
    this.price = 0;
    this.unit = '';
    this.total = 0;
    this.discountAmount = 0;
    this.totalAfterDiscount = 0;
  }
}
