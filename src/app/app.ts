import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import { TaskFilters } from './components/task-filters/task-filters';

import { Tarea, Filtro } from './models/tarea.interface';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskForm, TaskList, TaskFilters],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {
  titulo = 'DevTask';

  tareas: Tarea[] = [];

  filtroActual: Filtro = 'Todas';

  cargando = true;

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

  setTimeout(() => {

    this.tareas = this.taskService.obtenerTareas();

    this.cargando = false;

    this.cdr.detectChanges();

  }, 1500);

  }

    agregarTarea(tarea: Tarea): void {

    this.taskService.agregarTarea(tarea);

    this.tareas = this.taskService.obtenerTareas();

  }

    cambiarEstadoTarea(id: number): void {

    this.taskService.cambiarEstado(id);

    this.tareas = this.taskService.obtenerTareas();

  }

  cambiarFiltro(filtro: Filtro): void {
    this.filtroActual = filtro;
  }

  get tareasFiltradas(): Tarea[] {

    switch (this.filtroActual) {

      case 'Pendientes':
        return this.tareas.filter(tarea => !tarea.completada);

      case 'Completadas':
        return this.tareas.filter(tarea => tarea.completada);

      default:
        return this.tareas;
    }

  }
}
