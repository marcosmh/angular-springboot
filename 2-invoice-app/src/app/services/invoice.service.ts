import { Injectable, Service } from '@angular/core';
import { Invoice } from '../models/invoice';
import { invoiceData } from '../data/invoice.data';


//@Service()
@Injectable({
    providedIn: 'root'
})
export class InvoiceService {
    private invoice: Invoice = invoiceData;

    constructor() {}

    getInvoice(): Invoice {
        return this.invoice;
    }
}

