import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ContratosProyeccionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras.interface';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

//VISTA DEL CONTRATO DE SEGURO (TABLA_CONTRATOS_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS). MISMO PATRÓN QUE VistaMunicionEspecialComponent:
@Component({
  selector: 'app-vista-contrato-proy-seg-infraest',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-contrato-proy-seg-infraest.component.html',
  styleUrl: './vista-contrato-proy-seg-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaContratoProySegInfraestComponent {

  @Input() contratoProyeccionSeguroInfraestructuraData: ContratosProyeccionesSegurosInfraestructurasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
