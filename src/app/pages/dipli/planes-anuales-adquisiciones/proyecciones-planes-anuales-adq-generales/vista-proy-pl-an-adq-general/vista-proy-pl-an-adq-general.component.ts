import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VistaAsociadosComponent } from '../../../../../shared/components/vista-asociados/vista-asociados.component';

import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN GENERAL (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_GENERALES). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-adq-general',
  standalone: true,
  imports: [CommonModule, VistaAsociadosComponent],
  templateUrl: './vista-proy-pl-an-adq-general.component.html',
  styleUrl: './vista-proy-pl-an-adq-general.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnAdqGeneralComponent {

  @Input() proyeccionPlanAnualAdqGeneralData: ProyeccionesPlanesAnualesAdqGeneralesI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //CANTIDADES QUE EL LISTADO MUESTRA EN SUS COLUMNAS DE TABLAS HIJAS; LAS CUENTA EL LISTADO Y SE LAS PASA A LA VISTA (null = AÚN SE ESTÁN CONTANDO):
  @Input() cantidadProyPlAnAdqCdosIng: number | null = null;
  @Input() cantidadProyPlAnAdqInfraest: number | null = null;
  @Input() cantidadProyPlAnAdqEquipFijIng: number | null = null;
  @Input() cantidadProyPlAnEquipSubs: number | null = null;
  @Input() cantidadProyPlAnPozos: number | null = null;
  @Input() cantidadProyPlAnAsegBienes: number | null = null;

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
