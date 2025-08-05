export class Merchant {
  id: string;

  name: string;
  shortName?: string;
  address?: string;
  identity?: string;
  paymentType?: number;

  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;

  partnerType?: number;
  // bankAccountNumber?: string;
  // bankAccountName?: string;
  // bankId?: string;

  username?: string;
  secretKey?: string;
  password: string;

  status?: number;
  typeQr?: string;
  webhookUrl?: string;
  isBankConnected? : boolean
  constructor() {
    this.id = '';
    this.name = '';
    this.shortName = '';
    this.address = '';
    this.identity = '';
    this.contactEmail = '';
    this.contactName = '';
    this.contactPhone = '';
    // this.bankAccountNumber = '';
    // this.bankAccountName = '';
    // this.bankId = '';
    this.username = '';
    this.password = '';
    this.webhookUrl = '';
    this.isBankConnected = false;
    this.status = 0;
    this.typeQr = '';
    this.secretKey = '';
  }
}
