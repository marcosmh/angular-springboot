import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'total',
  templateUrl: './total.component.html',
})
export class TotalComponent {
  @Input() total: number = 0;

}
