import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VistaAsociadosComponent } from '../../../../../shared/components/vista-asociados/vista-asociados.component';

import { AseguramientosEquiposIngenierosI } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/aseguramientos-equipos-ingenieros.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DEL ASEGURAMIENTO DE EQUIPO DE INGENIEROS (TABLA_ASEGURAMIENTOS_EQUIPOS_INGENIEROS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-aseguramiento-equipo-ingeniero',
  standalone: true,
  imports: [CommonModule, VistaAsociadosComponent],
  templateUrl: './vista-aseguramiento-equipo-ingeniero.component.html',
  styleUrl: './vista-aseguramiento-equipo-ingeniero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaAseguramientoEquipoIngenieroComponent {

  @Input() aseguramientoEquipoIngenieroData: AseguramientosEquiposIngenierosI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //CANTIDADES QUE EL LISTADO MUESTRA EN SUS COLUMNAS DE TABLAS HIJAS; LAS CUENTA EL LISTADO Y SE LAS PASA A LA VISTA (null = AÚN SE ESTÁN CONTANDO):
  @Input() cantidadInclusionesSegEquipIng: number | null = null;

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
