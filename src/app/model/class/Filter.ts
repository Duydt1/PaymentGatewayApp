export class FilterRequest{
  searchTerm: string;
  fromDate?: string ;
  toDate?: string ;
  status: number;
  page: number;
  pageSize: number;
  ownerId: string;
  constructor(){
    this.searchTerm = '';
    this.fromDate = '1999-01-01';
    this.toDate = '9999-01-01';
    this.status = 0;
    this.page = 1;
    this.pageSize = 5;
    this.ownerId = '';
  }
}
