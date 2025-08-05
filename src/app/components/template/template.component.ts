import { Component, inject } from '@angular/core';
import { Template } from '../../model/class/Template';
import { MasterService } from '../../services/master.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-template',
  imports: [RouterLink, CommonModule],
  templateUrl: './template.component.html',
  styleUrl: './template.component.css'
})
export class TemplateComponent {
  masterService = inject(MasterService);
  objTemplate: Template = new Template();

  code: string = "// Nhập code ở đây...";
  options: any = {
    mode: 'html', // Chế độ ngôn ngữ (JS, HTML, Python, v.v.)
    theme: 'dracula', // Chủ đề (dracula, monokai, default, v.v.)
    lineNumbers: true // Hiển thị số dòng
  };
}
