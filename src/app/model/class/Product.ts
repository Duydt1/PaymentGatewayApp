export class Product {
  id: string;
  name: string;
  code: string;
  price: number;
  description: string;
  unitId: string;
  merchantId: string;

  constructor() {
    this.id = '';
    this.name = '';
    this.code = '';
    this.price = 0;
    this.description = '';
    this.unitId = '';
    this.merchantId = '';
  }
}
