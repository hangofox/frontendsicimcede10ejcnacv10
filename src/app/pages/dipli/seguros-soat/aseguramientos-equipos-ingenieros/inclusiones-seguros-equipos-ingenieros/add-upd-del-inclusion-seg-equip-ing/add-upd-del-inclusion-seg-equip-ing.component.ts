import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { InclusionesSegurosEquiposIngenierosI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros.interface';
import { AseguramientosEquiposIngenierosI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/aseguramientos-equipos-ingenieros.interface';
import { aMayusculasDipli, fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR INCLUSIONES DE SEGUROS (TABLA_INCLUSIONES_SEGUROS_EQUIPOS_INGENIEROS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-inclusion-seg-equip-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-inclusion-seg-equip-ing.component.html',
  styleUrl: './add-upd-del-inclusion-seg-equip-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelInclusionSegEquipIngComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() inclusionSeguroEquipoIngenieroData: InclusionesSegurosEquiposIngenierosI | null = null;
  //LA INCLUSIÓN DE SEGURO SIEMPRE QUEDA ASOCIADA A EL ASEGURAMIENTO DE EQUIPO DE INGENIEROS DESDE EL QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) aseguramientoEquipoIngeniero!: AseguramientosEquiposIngenierosI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<InclusionesSegurosEquiposIngenierosI>();
  @Output() eliminar = new EventEmitter<number>();

  inclusionesSegurosEquiposIngenierosForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['inclusionSeguroEquipoIngenieroData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.inclusionSeguroEquipoIngenieroData;
    this.inclusionesSegurosEquiposIngenierosForm = this.formBuilder.group({
      idInclusionSeguroEquipoIngeniero: [registro?.idInclusionSeguroEquipoIngeniero ?? null],
      fechaHMSIniciacionInclusionSeguroEquipoIngeniero: [fechaParaInputDipli(registro?.fechaHMSIniciacionInclusionSeguroEquipoIngeniero) || fechaHoraActualParaInputDipli(), Validators.required],
      fechaHMSFinalizacionInclusionSeguroEquipoIngeniero: [fechaParaInputDipli(registro?.fechaHMSFinalizacionInclusionSeguroEquipoIngeniero) || fechaHoraActualParaInputDipli(), Validators.required],
      descripcionInclusionSeguroEquipoIngeniero: [registro?.descripcionInclusionSeguroEquipoIngeniero ?? '']
    });
    if (this.banderaCrudEliminar) {
      this.inclusionesSegurosEquiposIngenierosForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.inclusionesSegurosEquiposIngenierosForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.inclusionesSegurosEquiposIngenierosForm.invalid) {
      this.inclusionesSegurosEquiposIngenierosForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.inclusionesSegurosEquiposIngenierosForm.getRawValue();

    const inclusionSeguroEquipoIngeniero: InclusionesSegurosEquiposIngenierosI = {
      idInclusionSeguroEquipoIngeniero: valoresFormulario.idInclusionSeguroEquipoIngeniero ?? undefined,
      fechaHMSIniciacionInclusionSeguroEquipoIngeniero: fechaParaBackendDipli(valoresFormulario.fechaHMSIniciacionInclusionSeguroEquipoIngeniero),
      fechaHMSFinalizacionInclusionSeguroEquipoIngeniero: fechaParaBackendDipli(valoresFormulario.fechaHMSFinalizacionInclusionSeguroEquipoIngeniero),
      descripcionInclusionSeguroEquipoIngeniero: aMayusculasDipli(valoresFormulario.descripcionInclusionSeguroEquipoIngeniero),
      aseguramientoEquipoIngenieroDTO: this.aseguramientoEquipoIngeniero
    };
    this.guardar.emit(inclusionSeguroEquipoIngeniero);
  }

  confirmarEliminar(): void {
    const idInclusionSeguroEquipoIngeniero = this.inclusionesSegurosEquiposIngenierosForm.getRawValue().idInclusionSeguroEquipoIngeniero;
    if (idInclusionSeguroEquipoIngeniero) {
      this.eliminar.emit(Number(idInclusionSeguroEquipoIngeniero));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
