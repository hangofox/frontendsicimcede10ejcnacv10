import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProyeccionesPlanesAnualesAdqEquipFijIngI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-equip-fij-ing/proyecciones-planes-anuales-adq-equip-fij-ing.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE EQUIPOS FIJOS DE INGENIEROS (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_EQUIP_FIJ_ING). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-adq-equip-fij-ing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-proy-pl-an-adq-equip-fij-ing.component.html',
  styleUrl: './vista-proy-pl-an-adq-equip-fij-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnAdqEquipFijIngComponent {

  @Input() proyeccionPlanAnualAdqEquipFijIngData: ProyeccionesPlanesAnualesAdqEquipFijIngI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
