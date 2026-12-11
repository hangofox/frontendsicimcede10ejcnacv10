import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProyeccionesPlanesAnualesAdqInfraestI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-infraest/proyecciones-planes-anuales-adq-infraest.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE INFRAESTRUCTURA (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_INFRAEST). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-adq-infraest',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-proy-pl-an-adq-infraest.component.html',
  styleUrl: './vista-proy-pl-an-adq-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnAdqInfraestComponent {

  @Input() proyeccionPlanAnualAdqInfraestData: ProyeccionesPlanesAnualesAdqInfraestI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
