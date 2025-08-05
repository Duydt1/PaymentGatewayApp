export class Setting {
  id: string;

  group?: string;
  key?: string;
  value?: string;
  description?: string;
  isActive?: boolean;

  constructor() {
    this.id = '';
    this.group = '';
    this.key = '';
    this.value = '';
    this.description = '';
    this.isActive = false;
  }
}
