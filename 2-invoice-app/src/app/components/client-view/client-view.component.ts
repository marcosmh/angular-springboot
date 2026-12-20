import { Component, Input } from '@angular/core';
import { Client } from '../../models/client';

@Component({
  imports: [],
  selector: 'client-view',
  templateUrl: './client-view.component.html',
})
export class ClientViewComponent {
  
  @Input() client: Client = new Client();

}
