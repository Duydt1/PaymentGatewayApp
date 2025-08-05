export class Bank {
  id: string;
  name: string;
  code: string;
  bin: string;
  shortName: string;
  logo: string;
  transferSupported: boolean;
  lookupSupported: boolean;
  swiftCode: string;
  support: number;
  isTransfer: boolean;

  constructor() {
    this.id = '';
    this.name = '';
    this.code = '';
    this.bin = '';
    this.shortName = '';
    this.logo = '';
    this.transferSupported = false;
    this.lookupSupported = false;
    this.swiftCode = '';
    this.support = 0;
    this.isTransfer = false;
  }
}
