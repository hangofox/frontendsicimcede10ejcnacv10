import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DocumentacionAnexaCotizProySoatsLinBlancI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/documentacion-anexa-cotiz-proy-soats-lin-blanc/documentacion-anexa-cotiz-proy-soats-lin-blanc.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DEL DOCUMENTO ANEXO DE COTIZACIÓN (TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_SOATS_LIN_BLANC). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-doc-anex-cotiz-proy-soat-lin-blanc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-doc-anex-cotiz-proy-soat-lin-blanc.component.html',
  styleUrl: './vista-doc-anex-cotiz-proy-soat-lin-blanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaDocAnexCotizProySoatLinBlancComponent {

  @Input() documentacionAnexaCotizProySoatLinBlancData: DocumentacionAnexaCotizProySoatsLinBlancI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
