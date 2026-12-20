import { Component, Input } from '@angular/core';
import { Company } from '../../models/compamy';

@Component({
  imports: [],
  selector: 'company-view',
  templateUrl: './company-view.component.html',
})
export class CompanyViewComponent {
  
  // @Input() company: Company = new Company();
  @Input() company: Company = {name: 'Empresa Default', fiscalNumber: 0 };

}
