import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ContratosProyeccionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras.interface';
import { ProyeccionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { TiposContratosSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/tipos-contratos-seguros-infraestructuras/tipos-contratos-seguros-infraestructuras.interface';
import { TiposResponsabilidadesContractualesI } from '../../../../../../interfaces/dipli/tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.interface';
import { aMayusculasDipli, fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR CONTRATOS DE SEGUROS (TABLA_CONTRATOS_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-contrato-proy-seg-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-contrato-proy-seg-infraest.component.html',
  styleUrl: './add-upd-del-contrato-proy-seg-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelContratoProySegInfraestComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() contratoProyeccionSeguroInfraestructuraData: ContratosProyeccionesSegurosInfraestructurasI | null = null;
  //EL CONTRATO DE SEGURO SIEMPRE QUEDA ASOCIADO A LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionSeguroInfraestructura!: ProyeccionesSegurosInfraestructurasI;
  @Input() tiposContratosSegurosInfraestructuras: TiposContratosSegurosInfraestructurasI[] = [];
  @Input() tiposResponsabilidadesContractuales: TiposResponsabilidadesContractualesI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ContratosProyeccionesSegurosInfraestructurasI>();
  @Output() eliminar = new EventEmitter<number>();

  contratosProyeccionesSegurosInfraestructurasForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['contratoProyeccionSeguroInfraestructuraData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.contratoProyeccionSeguroInfraestructuraData;
    this.contratosProyeccionesSegurosInfraestructurasForm = this.formBuilder.group({
      idContratoProyeccionSeguroInfraestructura: [registro?.idContratoProyeccionSeguroInfraestructura ?? null],
      numeroContratoSeguroInfraestructura: [registro?.numeroContratoSeguroInfraestructura ?? '', Validators.required],
      fechaHMSContratoProyeccionSeguroInfraestructura: [fechaParaInputDipli(registro?.fechaHMSContratoProyeccionSeguroInfraestructura) || fechaHoraActualParaInputDipli(), Validators.required],
      tipoContratoSeguroInfraestructuraSeleccionado: [registro?.tipoContratoSeguroInfraestructuraDTO?.idTipoContratoSeguroInfraestructura ?? '', Validators.required],
      tipoResponsabilidadContractualSeleccionado: [registro?.tipoResponsabilidadContractualDTO?.idTipoResponsabilidadContractual ?? '', Validators.required],
      descripcionContratoProyeccionSeguroInfraestructura: [registro?.descripcionContratoProyeccionSeguroInfraestructura ?? '']
    });
    if (this.banderaCrudEliminar) {
      this.contratosProyeccionesSegurosInfraestructurasForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.contratosProyeccionesSegurosInfraestructurasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.contratosProyeccionesSegurosInfraestructurasForm.invalid) {
      this.contratosProyeccionesSegurosInfraestructurasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.contratosProyeccionesSegurosInfraestructurasForm.getRawValue();
    const tipoContratoSeguroInfraestructura = this.tiposContratosSegurosInfraestructuras.find(item => item.idTipoContratoSeguroInfraestructura === Number(valoresFormulario.tipoContratoSeguroInfraestructuraSeleccionado)) ?? this.contratoProyeccionSeguroInfraestructuraData?.tipoContratoSeguroInfraestructuraDTO;
    const tipoResponsabilidadContractual = this.tiposResponsabilidadesContractuales.find(item => item.idTipoResponsabilidadContractual === Number(valoresFormulario.tipoResponsabilidadContractualSeleccionado)) ?? this.contratoProyeccionSeguroInfraestructuraData?.tipoResponsabilidadContractualDTO;

    const contratoProyeccionSeguroInfraestructura: ContratosProyeccionesSegurosInfraestructurasI = {
      idContratoProyeccionSeguroInfraestructura: valoresFormulario.idContratoProyeccionSeguroInfraestructura ?? undefined,
      numeroContratoSeguroInfraestructura: aMayusculasDipli(valoresFormulario.numeroContratoSeguroInfraestructura),
      fechaHMSContratoProyeccionSeguroInfraestructura: fechaParaBackendDipli(valoresFormulario.fechaHMSContratoProyeccionSeguroInfraestructura),
      tipoContratoSeguroInfraestructuraDTO: tipoContratoSeguroInfraestructura as TiposContratosSegurosInfraestructurasI,
      tipoResponsabilidadContractualDTO: tipoResponsabilidadContractual as TiposResponsabilidadesContractualesI,
      descripcionContratoProyeccionSeguroInfraestructura: aMayusculasDipli(valoresFormulario.descripcionContratoProyeccionSeguroInfraestructura),
      proyeccionSeguroInfraestructuraDTO: this.proyeccionSeguroInfraestructura
    };
    this.guardar.emit(contratoProyeccionSeguroInfraestructura);
  }

  confirmarEliminar(): void {
    const idContratoProyeccionSeguroInfraestructura = this.contratosProyeccionesSegurosInfraestructurasForm.getRawValue().idContratoProyeccionSeguroInfraestructura;
    if (idContratoProyeccionSeguroInfraestructura) {
      this.eliminar.emit(Number(idContratoProyeccionSeguroInfraestructura));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
