import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HistorialProyeccionesAnualesMultasYSancionatoriasI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/historial-proyecciones-anuales-multas-y-sancionatorias.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE MULTA O SANCIONATORIA (TABLA_HISTORIAL_PROYECCIONES_ANUALES_MULTAS_Y_SANCIONATORIAS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-hist-proy-an-multa-y-sanc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-hist-proy-an-multa-y-sanc.component.html',
  styleUrl: './vista-hist-proy-an-multa-y-sanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaHistProyAnMultaYSancComponent {

  @Input() historialProyeccionAnualMultaYSancionatoriaData: HistorialProyeccionesAnualesMultasYSancionatoriasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
