import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Item } from '../../models/item';

@Component({
  imports: [],
  selector: 'tr[row-item]',
  templateUrl: './row-item.component.html',
})
export class RowItemComponent {

  @Input() item!: Item;

  @Output() removeEventEmitter: EventEmitter<number> = new EventEmitter();

  onRemove(id: number): void {
    console.log("Remove item: " + id);
    this.removeEventEmitter.emit(id);
  }

}
