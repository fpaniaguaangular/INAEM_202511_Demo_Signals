import { Component, inject } from '@angular/core';
import { Servicio1 } from '../../services/servicio1';

@Component({
  selector: 'app-componente1',
  imports: [],
  templateUrl: './componente1.html',
  styleUrl: './componente1.css',
})
export class Componente1 {
  service1 = inject(Servicio1);
  nofunciona = this.service1.signalState();//Solo lo lee cuando ejecuta la sentencia
  constructor(){

  }
  changeSignal(){
    this.service1.revertState();
  }
}
