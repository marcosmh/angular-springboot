import { Component, Input } from '@angular/core';
import { Item } from '../../models/item';
import { RowItemComponent } from '../row-item/row-item.component';

@Component({
  imports: [RowItemComponent],
  selector: 'list-items',
  templateUrl: './list-items.component.html',
})
export class ListItemsComponent {

  @Input() items: Item[] = [];

}
