import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// 1. Cambia 'Mascota' por 'Mascotas'
import { Mascotas } from './components/mascota/mascota'; 

@Component({
  selector: 'app-root',
  // 2. Agrégalo aquí también en plural
  imports: [RouterOutlet, Mascotas], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('eje-11-cedh');
}