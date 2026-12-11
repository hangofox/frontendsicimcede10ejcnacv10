import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProyeccionesPlanesAnualesPozosI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-pozos/proyecciones-planes-anuales-pozos.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE POZO (TABLA_PROYECCIONES_PLANES_ANUALES_POZOS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-pozo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-proy-pl-an-pozo.component.html',
  styleUrl: './vista-proy-pl-an-pozo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnPozoComponent {

  @Input() proyeccionPlanAnualPozoData: ProyeccionesPlanesAnualesPozosI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
