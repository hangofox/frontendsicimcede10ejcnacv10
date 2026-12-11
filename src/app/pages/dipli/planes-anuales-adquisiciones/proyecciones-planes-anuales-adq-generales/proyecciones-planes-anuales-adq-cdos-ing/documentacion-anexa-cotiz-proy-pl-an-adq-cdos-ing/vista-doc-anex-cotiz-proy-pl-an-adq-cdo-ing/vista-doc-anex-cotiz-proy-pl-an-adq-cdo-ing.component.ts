import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DocumentacionAnexaCotizProyPlAnAdqCdosIngI } from '../../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../../dipli.constantes';

//VISTA DEL DOCUMENTO ANEXO DE COTIZACIÓN (TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_PL_AN_ADQ_CDOS_ING). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-doc-anex-cotiz-proy-pl-an-adq-cdo-ing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component.html',
  styleUrl: './vista-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaDocAnexCotizProyPlAnAdqCdoIngComponent {

  @Input() documentacionAnexaCotizProyPlAnAdqCdoIngData: DocumentacionAnexaCotizProyPlAnAdqCdosIngI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
