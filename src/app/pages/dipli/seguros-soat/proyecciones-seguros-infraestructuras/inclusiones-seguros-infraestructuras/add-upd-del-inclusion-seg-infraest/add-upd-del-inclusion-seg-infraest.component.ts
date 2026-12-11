import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { InclusionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/inclusiones-seguros-infraestructuras/inclusiones-seguros-infraestructuras.interface';
import { ProyeccionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { aMayusculasDipli, fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR INCLUSIONES DE SEGUROS (TABLA_INCLUSIONES_SEGUROS_INFRAESTRUCTURAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-inclusion-seg-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-inclusion-seg-infraest.component.html',
  styleUrl: './add-upd-del-inclusion-seg-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelInclusionSegInfraestComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() inclusionSeguroInfraestructuraData: InclusionesSegurosInfraestructurasI | null = null;
  //LA INCLUSIÓN DE SEGURO SIEMPRE QUEDA ASOCIADA A LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionSeguroInfraestructura!: ProyeccionesSegurosInfraestructurasI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<InclusionesSegurosInfraestructurasI>();
  @Output() eliminar = new EventEmitter<number>();

  inclusionesSegurosInfraestructurasForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['inclusionSeguroInfraestructuraData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.inclusionSeguroInfraestructuraData;
    this.inclusionesSegurosInfraestructurasForm = this.formBuilder.group({
      idInclusionSeguroInfraestructura: [registro?.idInclusionSeguroInfraestructura ?? null],
      fechaHMSIniciacionInclusionSeguroInfraestructura: [fechaParaInputDipli(registro?.fechaHMSIniciacionInclusionSeguroInfraestructura) || fechaHoraActualParaInputDipli(), Validators.required],
      fechaHMSFinalizacionInclusionSeguroInfraestructura: [fechaParaInputDipli(registro?.fechaHMSFinalizacionInclusionSeguroInfraestructura) || fechaHoraActualParaInputDipli(), Validators.required],
      descripcionInclusionSeguroInfraestructura: [registro?.descripcionInclusionSeguroInfraestructura ?? '']
    });
    if (this.banderaCrudEliminar) {
      this.inclusionesSegurosInfraestructurasForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.inclusionesSegurosInfraestructurasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.inclusionesSegurosInfraestructurasForm.invalid) {
      this.inclusionesSegurosInfraestructurasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.inclusionesSegurosInfraestructurasForm.getRawValue();

    const inclusionSeguroInfraestructura: InclusionesSegurosInfraestructurasI = {
      idInclusionSeguroInfraestructura: valoresFormulario.idInclusionSeguroInfraestructura ?? undefined,
      fechaHMSIniciacionInclusionSeguroInfraestructura: fechaParaBackendDipli(valoresFormulario.fechaHMSIniciacionInclusionSeguroInfraestructura),
      fechaHMSFinalizacionInclusionSeguroInfraestructura: fechaParaBackendDipli(valoresFormulario.fechaHMSFinalizacionInclusionSeguroInfraestructura),
      descripcionInclusionSeguroInfraestructura: aMayusculasDipli(valoresFormulario.descripcionInclusionSeguroInfraestructura),
      proyeccionSeguroInfraestructuraDTO: this.proyeccionSeguroInfraestructura
    };
    this.guardar.emit(inclusionSeguroInfraestructura);
  }

  confirmarEliminar(): void {
    const idInclusionSeguroInfraestructura = this.inclusionesSegurosInfraestructurasForm.getRawValue().idInclusionSeguroInfraestructura;
    if (idInclusionSeguroInfraestructura) {
      this.eliminar.emit(Number(idInclusionSeguroInfraestructura));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
