import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Tarea, Filtro } from './models/tarea.interface';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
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
}
