import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { IApiResponse } from '../../model/interface/master';
import { FormsModule } from '@angular/forms';
import { User } from '../../model/class/User';
import { Role } from '../../model/class/Role';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-user',
  imports: [RouterLink, FormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit{

  isFormVisible= signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  masterService = inject(MasterService);
  userList = signal<User[]>([]);
  roleList = signal<Role[]>([]);
  objUser: User = new User();
  alertService = inject(AlertService);

  ngOnInit(): void {
    this.getUsers();
    this.getRoles();
  }

  getUsers(){
    this.masterService.getAllUsers(1, 100).subscribe((res:IApiResponse)=>{
      this.userList.set(res.data);
    });

  }

  getRoles(){
    this.masterService.getAllRoles(1, 100).subscribe((res:IApiResponse)=>{
      this.roleList.set(res.data);
    });

  }

  onCreate() {
    this.masterService.createUser(this.objUser).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('User đã được tạo!');
            this.onClose();
            this.getUsers();
          }else{
            this.alertService.showError('Tạo user thất bại. '+ res.message);
          }
        },
        (error) => {
          this.alertService.showError('Lỗi trong quá trình tạo user.');
        }
    );
  }
  onUpdate() {
    this.masterService.updateUser(this.objUser).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('User đã được cập nhật!');
            this.onClose();
            this.getUsers();
          }else{
            this.alertService.showError('Cập nhật user thất bại. '+ res.message);
          }
        },
        (error) => {
          this.alertService.showError('Lỗi trong quá trình cập nhật user.');
        }
    );
  }
  onClose(){
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
  }
  onEdit(data: User){
    this.objUser = data;
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }

  async onDelete(id: string){
    const confirmed = await this.alertService.confirmAction(
      'Bạn có chắc chắn muốn xóa?',
      'Hành động này không thể hoàn tác!'
    );
    if(confirmed){
      this.masterService.deleteUser(id).subscribe(
        (res: IApiResponse) => {
          if(res.isSuccess){
            this.alertService.showSuccess('User đã được xóa!');
            this.onClose();
            this.getUsers();
          }else{
            this.alertService.showError('Xóa user thất bại. '+ res.message);
          }
        },
        (error) => {
          this.alertService.showError('Có lỗi trong quá trình xóa user.');
        }
    );
    }
  }
}
