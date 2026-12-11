import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { InclusionesSegurosLineasBlancasI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/inclusiones-seguros-lineas-blancas/inclusiones-seguros-lineas-blancas.interface';
import { AseguramientosLineasBlancasI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/aseguramientos-lineas-blancas.interface';
import { aMayusculasDipli, fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR INCLUSIONES DE SEGUROS (TABLA_INCLUSIONES_SEGUROS_LINEAS_BLANCAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-inclusion-seg-lin-blanc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-inclusion-seg-lin-blanc.component.html',
  styleUrl: './add-upd-del-inclusion-seg-lin-blanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelInclusionSegLinBlancComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() inclusionSeguroLineaBlancaData: InclusionesSegurosLineasBlancasI | null = null;
  //LA INCLUSIÓN DE SEGURO SIEMPRE QUEDA ASOCIADA A EL ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA DESDE EL QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) aseguramientoLineaBlanca!: AseguramientosLineasBlancasI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<InclusionesSegurosLineasBlancasI>();
  @Output() eliminar = new EventEmitter<number>();

  inclusionesSegurosLineasBlancasForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['inclusionSeguroLineaBlancaData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.inclusionSeguroLineaBlancaData;
    this.inclusionesSegurosLineasBlancasForm = this.formBuilder.group({
      idInclusionSeguroLineaBlanca: [registro?.idInclusionSeguroLineaBlanca ?? null],
      fechaHMSIniciacionInclusionSeguroLineaBlanca: [fechaParaInputDipli(registro?.fechaHMSIniciacionInclusionSeguroLineaBlanca) || fechaHoraActualParaInputDipli(), Validators.required],
      fechaHMSFinalizacionInclusionSeguroLineaBlanca: [fechaParaInputDipli(registro?.fechaHMSFinalizacionInclusionSeguroLineaBlanca) || fechaHoraActualParaInputDipli(), Validators.required],
      descripcionInclusionSeguroLineaBlanca: [registro?.descripcionInclusionSeguroLineaBlanca ?? '']
    });
    if (this.banderaCrudEliminar) {
      this.inclusionesSegurosLineasBlancasForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.inclusionesSegurosLineasBlancasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.inclusionesSegurosLineasBlancasForm.invalid) {
      this.inclusionesSegurosLineasBlancasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.inclusionesSegurosLineasBlancasForm.getRawValue();

    const inclusionSeguroLineaBlanca: InclusionesSegurosLineasBlancasI = {
      idInclusionSeguroLineaBlanca: valoresFormulario.idInclusionSeguroLineaBlanca ?? undefined,
      fechaHMSIniciacionInclusionSeguroLineaBlanca: fechaParaBackendDipli(valoresFormulario.fechaHMSIniciacionInclusionSeguroLineaBlanca),
      fechaHMSFinalizacionInclusionSeguroLineaBlanca: fechaParaBackendDipli(valoresFormulario.fechaHMSFinalizacionInclusionSeguroLineaBlanca),
      descripcionInclusionSeguroLineaBlanca: aMayusculasDipli(valoresFormulario.descripcionInclusionSeguroLineaBlanca),
      aseguramientoLineaBlancaDTO: this.aseguramientoLineaBlanca
    };
    this.guardar.emit(inclusionSeguroLineaBlanca);
  }

  confirmarEliminar(): void {
    const idInclusionSeguroLineaBlanca = this.inclusionesSegurosLineasBlancasForm.getRawValue().idInclusionSeguroLineaBlanca;
    if (idInclusionSeguroLineaBlanca) {
      this.eliminar.emit(Number(idInclusionSeguroLineaBlanca));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
