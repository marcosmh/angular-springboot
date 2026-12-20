import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'invoice-view',
  templateUrl: './invoice-view.component.html',
})
export class InvoiceViewComponent {
  @Input() name!: string;
  @Input() id!: number;

}
