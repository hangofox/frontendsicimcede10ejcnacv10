import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InclusionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/inclusiones-seguros-infraestructuras/inclusiones-seguros-infraestructuras.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA INCLUSIÓN DE SEGURO (TABLA_INCLUSIONES_SEGUROS_INFRAESTRUCTURAS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-inclusion-seg-infraest',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-inclusion-seg-infraest.component.html',
  styleUrl: './vista-inclusion-seg-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaInclusionSegInfraestComponent {

  @Input() inclusionSeguroInfraestructuraData: InclusionesSegurosInfraestructurasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
