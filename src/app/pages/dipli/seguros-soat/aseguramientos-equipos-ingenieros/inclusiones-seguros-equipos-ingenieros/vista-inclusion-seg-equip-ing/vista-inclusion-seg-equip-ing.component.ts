import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InclusionesSegurosEquiposIngenierosI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA INCLUSIÓN DE SEGURO (TABLA_INCLUSIONES_SEGUROS_EQUIPOS_INGENIEROS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-inclusion-seg-equip-ing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-inclusion-seg-equip-ing.component.html',
  styleUrl: './vista-inclusion-seg-equip-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaInclusionSegEquipIngComponent {

  @Input() inclusionSeguroEquipoIngenieroData: InclusionesSegurosEquiposIngenierosI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
