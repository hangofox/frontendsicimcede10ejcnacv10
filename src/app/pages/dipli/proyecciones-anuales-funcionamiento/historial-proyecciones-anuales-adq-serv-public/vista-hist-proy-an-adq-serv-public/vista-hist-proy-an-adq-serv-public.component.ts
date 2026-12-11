import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HistorialProyeccionesAnualesAdqServPublicI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/historial-proyecciones-anuales-adq-serv-public.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DEL PAGO DE SERVICIO PÚBLICO (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_SERV_PUBLIC). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-hist-proy-an-adq-serv-public',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-hist-proy-an-adq-serv-public.component.html',
  styleUrl: './vista-hist-proy-an-adq-serv-public.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaHistProyAnAdqServPublicComponent {

  @Input() historialProyeccionAnualAdqServPublicData: HistorialProyeccionesAnualesAdqServPublicI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
