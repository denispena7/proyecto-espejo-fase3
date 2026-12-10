
import { Injectable } from '@angular/core';
import { Tarea } from '../models/tarea.interface';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tareas: Tarea[] = [
    {
      id: 1,
      titulo: 'Aprender la sintaxis de ES6',
      prioridad: 'Alta',
      completada: true
    },
    {
      id: 2,
      titulo: 'Dominar la asincronía y Fetch',
      prioridad: 'Media',
      completada: false
    },
    {
      id: 3,
      titulo: 'Migrar el proyecto a Angular',
      prioridad: 'Baja',
      completada: false
    }
  ];

  obtenerTareas(): Tarea[] {
    return this.tareas;
  }

  agregarTarea(tarea: Tarea): void {
    this.tareas = [...this.tareas, tarea];
  }

  cambiarEstado(id: number): void {
    this.tareas = this.tareas.map(tarea =>
      tarea.id === id
        ? { ...tarea, completada: !tarea.completada }
        : tarea
    );
  }

}
