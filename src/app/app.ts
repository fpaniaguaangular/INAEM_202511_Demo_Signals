import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Componente1 } from "./components/componente1/componente1";
import { FootComponent } from "./components/foot-component/foot-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Componente1, FootComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('INAEM_202511_Demo_Signals');
}
