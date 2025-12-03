import { Component, inject } from '@angular/core';
import { Servicio1 } from '../../services/servicio1';
import { effect } from '@angular/core';

@Component({
  selector: 'app-componente2',
  imports: [],
  templateUrl: './componente2.html',
  styleUrl: './componente2.css',
})
export class Componente2 {
  service1 = inject(Servicio1);
  contador = 0;
  constructor() {
    effect(() => {
      this.service1.signalState();
      this.service1.signalFooterVisible();
      this.contador++;
    });
  }
}
