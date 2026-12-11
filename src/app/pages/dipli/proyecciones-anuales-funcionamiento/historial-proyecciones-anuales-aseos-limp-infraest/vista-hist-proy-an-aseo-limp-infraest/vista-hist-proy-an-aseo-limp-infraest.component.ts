import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HistorialProyeccionesAnualesAseosLimpInfraestI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/historial-proyecciones-anuales-aseos-limp-infraest.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE ASEO Y LIMPIEZA (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ASEOS_LIMP_INFRAEST). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-hist-proy-an-aseo-limp-infraest',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-hist-proy-an-aseo-limp-infraest.component.html',
  styleUrl: './vista-hist-proy-an-aseo-limp-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaHistProyAnAseoLimpInfraestComponent {

  @Input() historialProyeccionAnualAseoLimpInfraestData: HistorialProyeccionesAnualesAseosLimpInfraestI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
