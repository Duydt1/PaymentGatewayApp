export class User {
  id: string;

  email: string;
  userName: string;
  passWord: string;
  fullName: string;
  phoneNumber: string;
  roles: string[];
  roleName: string;

  constructor() {
    this.id = "";
    this.email = "";
    this.userName = "";
    this.passWord = "";
    this.fullName = "";
    this.phoneNumber = "";
    this.roles = [""];
    this.roleName = "";
  }
}
