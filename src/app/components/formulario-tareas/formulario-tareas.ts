import { Component, model } from '@angular/core';
import { ITarea } from '../../interfaces/itarea';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-formulario-tareas',
  imports: [FormsModule, JsonPipe],
  templateUrl: './formulario-tareas.html',
  styleUrl: './formulario-tareas.css',
})
export class FormularioTareas {
  public tarea = model<ITarea>({
    id : 0,
    nombre : ""
  });
  constructor(){
    setTimeout(()=>{
      this.tarea.update(()=>({id:this.tarea().id, nombre:'Cambiado'}))
    },2000)
  }
}
