
import { Component, EventEmitter, Output } from '@angular/core';
import { Prioridad, Tarea } from '../../models/tarea.interface';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  @Output() tareaCreada = new EventEmitter<Tarea>();

  titulo = '';
  prioridad: Prioridad = 'Media';

  prioridades: Prioridad[] = ['Alta', 'Media', 'Baja'];

  agregarTarea(): void {

    if (!this.titulo.trim()) {
      return;
    }

    const nuevaTarea: Tarea = {
      id: Date.now(),
      titulo: this.titulo.trim(),
      prioridad: this.prioridad,
      completada: false
    };

    this.tareaCreada.emit(nuevaTarea);

    this.titulo = '';
    this.prioridad = 'Media';
  }

  actualizarPrioridad(valor: string): void {

  if (valor === 'Alta' || valor === 'Media' || valor === 'Baja') {
    this.prioridad = valor;
  }

}
}
