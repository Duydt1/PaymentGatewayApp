import { Component, inject, OnInit } from "@angular/core";
import { MasterService } from "../../services/master.service";
import { User } from "../../model/class/User";
import { IApiResponse } from "../../model/interface/master";

@Component({
  selector: "app-account",
  imports: [],
  templateUrl: "./account.component.html",
  styleUrl: "./account.component.css",
})
export class AccountComponent implements OnInit {
  masterService = inject(MasterService);
  objUser: User = new User();

  ngOnInit(): void {
    this.masterService.getUserDetail().subscribe((res: IApiResponse) => {
      if (res.isSuccess) {
        this.objUser = res.data;
      }
    });
  }
}
