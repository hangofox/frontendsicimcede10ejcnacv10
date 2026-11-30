import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VistaAsociadosComponent } from '../../../../../shared/components/vista-asociados/vista-asociados.component';

import { ApoyosObrRedMitigGestRiesgDesastI } from '../../../../../interfaces/digei/gestion-riesgo/apoyos-obr-red-mitig-gest-riesg-desast/apoyos-obr-red-mitig-gest-riesg-desast.interface';

@Component({
  selector: 'app-vista-apoyo-obr-red-mitig-gest-riesg-desast',
  standalone: true,
  imports: [CommonModule, VistaAsociadosComponent],
  templateUrl: './vista-apoyo-obr-red-mitig-gest-riesg-desast.component.html',
  styleUrl: './vista-apoyo-obr-red-mitig-gest-riesg-desast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaApoyoObrRedMitigGestRiesgDesastComponent {

  @Input() apoyoObrRedMitigGestRiesgDesastData: ApoyosObrRedMitigGestRiesgDesastI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //REGISTROS ASOCIADOS AL APOYO QUE EL LISTADO MUESTRA EN COLUMNAS (CHULO CON LA CANTIDAD O "NO"); LOS CUENTA EL LISTADO Y SE LOS PASA
  //A LA VISTA EN EL MISMO ORDEN DE LAS COLUMNAS (cantidad null = AÚN SE ESTÁN CONTANDO):
  @Input() asociados: { etiqueta: string; cantidad: number | null; descripcion: string }[] = [];

  //MUESTRA UNA FECHA DEL BACKEND (EJ. "2026-10-23T14:30:00.000-05:00" O "2026-10-23 14:30:00.0") COMO "2026-10-23 14:30", SIN
  //CONVERTIRLA DE ZONA HORARIA (EL BACKEND YA LA ENTREGA EN HORA DE BOGOTÁ POR spring.jackson.time-zone):
  formatearFecha(fecha: unknown): string {
    if (!fecha) return '-';
    return String(fecha).replace('T', ' ').slice(0, 16);
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
