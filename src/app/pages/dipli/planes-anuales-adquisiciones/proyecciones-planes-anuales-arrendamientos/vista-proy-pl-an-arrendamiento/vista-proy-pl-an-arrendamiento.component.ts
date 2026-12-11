import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProyeccionesPlanesAnualesArrendamientosI } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/proyecciones-planes-anuales-arrendamientos.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE ARRENDAMIENTO (TABLA_PROYECCIONES_PLANES_ANUALES_ARRENDAMIENTOS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-arrendamiento',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-proy-pl-an-arrendamiento.component.html',
  styleUrl: './vista-proy-pl-an-arrendamiento.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnArrendamientoComponent {

  @Input() proyeccionPlanAnualArrendamientoData: ProyeccionesPlanesAnualesArrendamientosI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
