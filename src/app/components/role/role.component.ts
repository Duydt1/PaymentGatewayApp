import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MasterService } from '../../services/master.service';
import { IApiResponse } from '../../model/interface/master';
import { FormsModule } from '@angular/forms';
import { Role } from '../../model/class/Role';

@Component({
  selector: 'app-role',
  imports: [RouterLink, FormsModule],
  templateUrl: './role.component.html',
  styleUrl: './role.component.css'
})
export class RoleComponent implements OnInit{

  isFormVisible= signal<boolean>(false);
  isUpdate = signal<boolean>(false);
  masterService = inject(MasterService);
  roleList = signal<Role[]>([]);
  objRole: Role = new Role();



  ngOnInit(): void {
    this.getRoles();
  }

  getRoles(){
    this.masterService.getAllRoles(1, 100).subscribe((res:IApiResponse)=>{
      this.roleList.set(res.data);
    });

  }

  onCreate() {
    this.masterService.createRole(this.objRole).subscribe(
        (res: IApiResponse) => {
            alert("Role Created");
            this.onClose();
            this.getRoles();
        },
        (error) => {
            alert('Api Error');
        }
    );
  }
  onUpdate() {
    this.masterService.updateRole(this.objRole).subscribe(
        (res: IApiResponse) => {
            alert("Role Updated");
            this.onClose();
            this.getRoles();
        },
        (error) => {
            alert('Api Error');
        }
    );
  }
  onClose(){
    this.isFormVisible.set(false);
    this.isUpdate.set(false);
  }
  onEdit(data: Role){
    this.objRole = data;
    this.isFormVisible.set(true);
    this.isUpdate.set(true);
  }

  onDelete(id: string){
    const isDelete = confirm("Are you sure want to Delete?")
    if(isDelete){
      this.masterService.deleteRole(id).subscribe(
        (res: IApiResponse) => {
            alert("Role Deleted");
            this.onClose();
            this.getRoles();
        },
        (error) => {
            alert('Api Error');
        }
    );
    }
  }
}
