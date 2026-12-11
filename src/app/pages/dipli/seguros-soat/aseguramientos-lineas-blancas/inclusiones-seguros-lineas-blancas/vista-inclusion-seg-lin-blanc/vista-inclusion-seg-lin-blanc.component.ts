import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InclusionesSegurosLineasBlancasI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/inclusiones-seguros-lineas-blancas/inclusiones-seguros-lineas-blancas.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA INCLUSIÓN DE SEGURO (TABLA_INCLUSIONES_SEGUROS_LINEAS_BLANCAS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-inclusion-seg-lin-blanc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-inclusion-seg-lin-blanc.component.html',
  styleUrl: './vista-inclusion-seg-lin-blanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaInclusionSegLinBlancComponent {

  @Input() inclusionSeguroLineaBlancaData: InclusionesSegurosLineasBlancasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
