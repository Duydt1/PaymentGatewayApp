export class PaymentAccount{
  id: string;
  name: string;
  bankAccountNumber: string;
  bankAccountName: string;
  bankId: string;
  isDefault: boolean;
  constructor(){
    this.id = '';
    this.name = '';
    this.bankAccountName = '';
    this.bankAccountNumber = '';
    this.bankId = '';
    this.isDefault = false;
  }
}
