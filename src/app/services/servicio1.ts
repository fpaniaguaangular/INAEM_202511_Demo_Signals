import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Servicio1 {
  private delay = 3000;
  signalState : WritableSignal<boolean> = signal(true);
  signalFooterVisible : WritableSignal<boolean> = signal(false);

  constructor() {
    setTimeout(()=>{
      this.signalFooterVisible.update(()=>true)
    },this.delay);
    setTimeout(()=>{
      this.signalFooterVisible.update(()=>false)
    },this.delay*2);
  }
  
  public revertState() {
    this.signalState.update(()=>!this.signalState());
    console.log(this.signalState());
  }
}
