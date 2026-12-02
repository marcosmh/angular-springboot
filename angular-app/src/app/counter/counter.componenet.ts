import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.componenet.css',
  templateUrl: './counter.componenet.html',
})
export class CounterComponent implements OnInit {

  counter: number = 0;

  @Input() title?: string;
  @Output() counterEmit: EventEmitter<number> = new EventEmitter<number>();

  ngOnInit(): void {
    this.counter = parseInt(sessionStorage.getItem('counter')!) ||  0;
    console.log('Creando componente counter');
  }

  setCounter(): void {
    this.counter = this.counter + 1;
    sessionStorage.setItem('counter', this.counter.toString());
    this.counterEmit.emit( this.counter );
  }

 


}
