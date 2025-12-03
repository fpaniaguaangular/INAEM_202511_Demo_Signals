import { computed, Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Servicio1 {
  private delay = 3000;
  counter = signal<number>(0);

  signalState: WritableSignal<boolean> = signal(true);
  signalFooterVisible: WritableSignal<boolean> = signal(false);
  computedCounter = computed(() => (this.counter() + 1));

  constructor() {
    setTimeout(() => {
      this.signalFooterVisible.update(() => true)
    }, this.delay);
    setTimeout(() => {
      this.signalFooterVisible.update(() => false)
    }, this.delay * 2);
  }

  public revertState() {
    this.signalState.update(() => !this.signalState());
    console.log(this.signalState());
    this.counter.update((counter) => counter + 1);
    console.log("ComputedCounter:" + this.computedCounter());
  }
}
