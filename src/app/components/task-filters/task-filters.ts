import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Filtro } from '../../models/tarea.interface';

@Component({
  selector: 'app-task-filters',
  standalone: true,
  imports: [],
  templateUrl: './task-filters.html',
  styleUrl: './task-filters.css'
})
export class TaskFilters {

  @Input() filtroActual: Filtro = 'Todas';

  @Output() filtroCambiado = new EventEmitter<Filtro>();

  filtros: Filtro[] = ['Todas', 'Pendientes', 'Completadas'];

  cambiarFiltro(filtro: Filtro): void {
    this.filtroCambiado.emit(filtro);
  }
}