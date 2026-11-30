import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';


@Component({
  imports: [RouterOutlet, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // protected readonly title = signal('angular-app');
  protected readonly title = signal('Hola Mundo');
  protected readonly subTitle = signal('Que la fuerza te acompañe!');
  protected readonly congratulation = signal('Congratulations! Your app is running.');
  users = ['Anakin','Luke','ObiWan','Yoda'];
}
