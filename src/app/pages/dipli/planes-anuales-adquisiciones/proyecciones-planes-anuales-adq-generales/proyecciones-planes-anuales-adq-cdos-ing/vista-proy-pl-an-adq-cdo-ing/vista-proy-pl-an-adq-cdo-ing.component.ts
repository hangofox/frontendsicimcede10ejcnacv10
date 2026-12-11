import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VistaAsociadosComponent } from '../../../../../../shared/components/vista-asociados/vista-asociados.component';

import { ProyeccionesPlanesAnualesAdqCdosIngI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_CDOS_ING). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-pl-an-adq-cdo-ing',
  standalone: true,
  imports: [CommonModule, VistaAsociadosComponent],
  templateUrl: './vista-proy-pl-an-adq-cdo-ing.component.html',
  styleUrl: './vista-proy-pl-an-adq-cdo-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProyPlAnAdqCdoIngComponent {

  @Input() proyeccionPlanAnualAdqCdoIngData: ProyeccionesPlanesAnualesAdqCdosIngI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //CANTIDADES QUE EL LISTADO MUESTRA EN SUS COLUMNAS DE TABLAS HIJAS; LAS CUENTA EL LISTADO Y SE LAS PASA A LA VISTA (null = AÚN SE ESTÁN CONTANDO):
  @Input() cantidadDocAnexCotizProyPlAnAdqCdosIng: number | null = null;

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
