import { Component, Input } from '@angular/core';
import { Item } from '../../models/item';

@Component({
  imports: [],
  selector: 'tr[row-item]',
  templateUrl: './row-item.component.html',
})
export class RowItemComponent {

  @Input() item!: Item;

}
