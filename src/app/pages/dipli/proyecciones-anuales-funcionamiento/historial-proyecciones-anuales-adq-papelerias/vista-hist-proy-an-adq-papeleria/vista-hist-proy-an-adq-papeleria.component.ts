import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HistorialProyeccionesAnualesAdqPapeleriasI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/historial-proyecciones-anuales-adq-papelerias.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE ADQUISICIÓN DE PAPELERÍA (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_PAPELERIAS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-hist-proy-an-adq-papeleria',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-hist-proy-an-adq-papeleria.component.html',
  styleUrl: './vista-hist-proy-an-adq-papeleria.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaHistProyAnAdqPapeleriaComponent {

  @Input() historialProyeccionAnualAdqPapeleriaData: HistorialProyeccionesAnualesAdqPapeleriasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
