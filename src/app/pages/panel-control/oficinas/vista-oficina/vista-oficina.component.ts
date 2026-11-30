import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OficinasI } from '../../../../interfaces/panel-control/oficinas/oficinas.interface';

@Component({
  selector: 'app-vista-oficina',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-oficina.component.html',
  styleUrl: './vista-oficina.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaOficinaComponent {

  @Input() oficinaData: OficinasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();
  //CANTIDAD DE CENTROS DE COSTOS QUE MUESTRA LA COLUMNA DEL LISTADO (LA CUENTA EL LISTADO):
  @Input() cantidadCentrosCostos: number | null = null;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
