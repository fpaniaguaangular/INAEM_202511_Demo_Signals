import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Servicio1 {
  signalState : WritableSignal<boolean> = signal(true);
  
  public revertState() {
    this.signalState.update(()=>!this.signalState());
    console.log(this.signalState());
  }
}
