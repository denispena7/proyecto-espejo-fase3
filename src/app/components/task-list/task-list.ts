import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../models/tarea.interface';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {

  @Input() tareas: Tarea[] = [];

  @Output() tareaCambiada = new EventEmitter<number>();

  cambiarEstado(id: number): void {
    this.tareaCambiada.emit(id);
  }

}