import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CounterComponent } from './counter/counter.componenet';


@Component({
  imports: [CounterComponent, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {


  ngOnInit(): void {
    this.counter = parseInt(sessionStorage.getItem('counter')!) ||  0;
  }
  
  // protected readonly title = signal('angular-app');
  protected readonly title = signal('Hola Mundo');
  protected readonly subTitle = signal('Que la fuerza te acompañe!');
  protected readonly congratulation = signal('Congratulations! Your app is running.');

  titleContador = signal('Contador con estado de session.');
  
  users = ['Anakin','Luke','ObiWan','Yoda'];
  
  visible: boolean = false;

  counter: number = 0;

  setVisible(): void {
    this.visible = this.visible ? false : true;
    console.log('clic');
  }

  setCounter(counter: number): void {
    this.counter = counter;
  }



}
