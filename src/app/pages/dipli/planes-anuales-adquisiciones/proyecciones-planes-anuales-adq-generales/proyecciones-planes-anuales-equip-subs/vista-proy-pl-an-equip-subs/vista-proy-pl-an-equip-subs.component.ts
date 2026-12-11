import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProyeccionesPlanesAnualesEquipSubsI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-equip-subs/proyecciones-planes-anuales-equip-subs.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS (TABLA_PROYECCIONES_PLANES_ANUALES_EQUIP_SUBS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-equip-subs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-proy-pl-an-equip-subs.component.html',
  styleUrl: './vista-proy-pl-an-equip-subs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnEquipSubsComponent {

  @Input() proyeccionPlanAnualEquipSubsData: ProyeccionesPlanesAnualesEquipSubsI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
