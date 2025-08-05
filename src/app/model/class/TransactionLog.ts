export class TransactionLog {
  id: string
  smsBody?: string;
  transferBank?: string;
  transferAccount?: string;
  receiveAccount?: string;
  receiveBank?: string;
  amount?: number;
  bankAccountName?: string;
  orderId?: string;
  merchantId?: string;

  constructor() {
    this.id = '';
    this.smsBody = '';
    this.transferBank = '';
    this.transferAccount = '';
    this.receiveAccount = '';
    this.receiveBank = '';
    this.amount = 0;
    this.merchantId = '';
  }
}
