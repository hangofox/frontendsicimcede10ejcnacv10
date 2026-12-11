import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VistaAsociadosComponent } from '../../../../../shared/components/vista-asociados/vista-asociados.component';

import { AseguramientosLineasBlancasI } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/aseguramientos-lineas-blancas.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DEL ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA (TABLA_ASEGURAMIENTOS_LINEAS_BLANCAS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-aseguramiento-linea-blanca',
  standalone: true,
  imports: [CommonModule, VistaAsociadosComponent],
  templateUrl: './vista-aseguramiento-linea-blanca.component.html',
  styleUrl: './vista-aseguramiento-linea-blanca.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaAseguramientoLineaBlancaComponent {

  @Input() aseguramientoLineaBlancaData: AseguramientosLineasBlancasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //CANTIDADES QUE EL LISTADO MUESTRA EN SUS COLUMNAS DE TABLAS HIJAS; LAS CUENTA EL LISTADO Y SE LAS PASA A LA VISTA (null = AÚN SE ESTÁN CONTANDO):
  @Input() cantidadInclusionesSegLinBlanc: number | null = null;

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
