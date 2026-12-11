import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProyeccionesPlanesAnualesAsegBienesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-aseg-bienes/proyecciones-planes-anuales-aseg-bienes.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE ASEGURAMIENTO DE BIENES (TABLA_PROYECCIONES_PLANES_ANUALES_ASEG_BIENES). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-aseg-bien',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-proy-pl-an-aseg-bien.component.html',
  styleUrl: './vista-proy-pl-an-aseg-bien.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnAsegBienComponent {

  @Input() proyeccionPlanAnualAsegBienData: ProyeccionesPlanesAnualesAsegBienesI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
