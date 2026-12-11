import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VistaAsociadosComponent } from '../../../../../shared/components/vista-asociados/vista-asociados.component';

import { ProyeccionesSegurosInfraestructurasI } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

//VISTA DE LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA (TABLA_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-proy-seguro-infraestructura',
  standalone: true,
  imports: [CommonModule, VistaAsociadosComponent],
  templateUrl: './vista-proy-seguro-infraestructura.component.html',
  styleUrl: './vista-proy-seguro-infraestructura.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaProySeguroInfraestructuraComponent {

  @Input() proyeccionSeguroInfraestructuraData: ProyeccionesSegurosInfraestructurasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //CANTIDADES QUE EL LISTADO MUESTRA EN SUS COLUMNAS DE TABLAS HIJAS; LAS CUENTA EL LISTADO Y SE LAS PASA A LA VISTA (null = AÚN SE ESTÁN CONTANDO):
  @Input() cantidadContratosProySegInfraest: number | null = null;
  @Input() cantidadInclusionesSegInfraest: number | null = null;

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
