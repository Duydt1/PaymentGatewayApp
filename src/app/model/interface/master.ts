export interface IApiResponse{
  status: string,
  isSuccess: boolean,
  totalItems:number,
  message: string,
  data: any
}

export interface LoginRequest{
  email:string,
  password:string
}


