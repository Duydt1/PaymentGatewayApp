export class QrCode {
  qrCode: string;
  bankAccountName: string;
  bankAccountNumber: string;
  amount: number;
  billNumber: string;

  constructor() {
    this.qrCode = '';
    this.bankAccountName = '';
    this.bankAccountNumber = '';
    this.amount = 0;
    this.billNumber = '';
  }

}
