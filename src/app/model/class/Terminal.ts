export class Terminal {
  id: string
  name?: string;
  code?: string;
  address?: string;
  mccCode?: number;
  mccName?: string;
  bankAccountNumber?: string;
  bankAccountName?: string;
  bankId?: string;
  merchantId?: string;
  isDefault?: boolean;
  status?: boolean;

  constructor() {
    this.id = '';
    this.name = '';
    this.code = '';
    this.address = '';
    this.mccName = '';
    this.mccCode = 0;
    this.merchantId = '';
    this.bankAccountNumber = '';
    this.bankAccountName = '';
    this.bankId = '';
    this.isDefault = false;
    this.status = false;
  }
}
