import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Componente1 } from "./components/componente1/componente1";
import { FootComponent } from "./components/foot-component/foot-component";
import { Servicio1 } from './services/servicio1';
import { Componente2 } from "./components/componente2/componente2";
import { FormularioTareas } from "./components/formulario-tareas/formulario-tareas";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Componente1, FootComponent, Componente2, FormularioTareas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('INAEM_202511_Demo_Signals');
  service1 = inject(Servicio1);
}
