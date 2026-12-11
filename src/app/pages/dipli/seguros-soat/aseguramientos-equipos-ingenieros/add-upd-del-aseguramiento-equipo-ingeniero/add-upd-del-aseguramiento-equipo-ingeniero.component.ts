import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AseguramientosEquiposIngenierosI } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/aseguramientos-equipos-ingenieros.interface';
import { AseguradorasI } from '../../../../../interfaces/seguros/seguros.interface';
import { EquiposIngenierosI } from '../../../../../interfaces/dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { MicrolistadoEquiposIngenierosComponent } from '../../../microlistado-equipos-ingenieros/microlistado-equipos-ingenieros.component';
import { aMayusculasDipli, fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR ASEGURAMIENTOS DE EQUIPOS DE INGENIEROS (TABLA_ASEGURAMIENTOS_EQUIPOS_INGENIEROS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//EL EQUIPO DE INGENIEROS SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-aseguramiento-equipo-ingeniero',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoEquiposIngenierosComponent],
  templateUrl: './add-upd-del-aseguramiento-equipo-ingeniero.component.html',
  styleUrl: './add-upd-del-aseguramiento-equipo-ingeniero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelAseguramientoEquipoIngenieroComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() aseguramientoEquipoIngenieroData: AseguramientosEquiposIngenierosI | null = null;
  @Input() aseguradoras: AseguradorasI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<AseguramientosEquiposIngenierosI>();
  @Output() eliminar = new EventEmitter<number>();

  aseguramientosEquiposIngenierosForm!: FormGroup;

  //EL EQUIPO DE INGENIEROS ELEGIDO EN EL MICROLISTADO (O, AL MODIFICAR, EL DEL REGISTRO):
  equipoIngenieroSeleccionado: EquiposIngenierosI | null = null;
  modalMicrolistadoEquiposIngenierosVisible = false;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['aseguramientoEquipoIngenieroData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.aseguramientoEquipoIngenieroData;
    this.equipoIngenieroSeleccionado = registro?.equipoIngenieroDTO ?? null;
    this.modalMicrolistadoEquiposIngenierosVisible = false;
    this.aseguramientosEquiposIngenierosForm = this.formBuilder.group({
      idAseguramientoEquipoIngeniero: [registro?.idAseguramientoEquipoIngeniero ?? null],
      numeroSeguroAseguramientoEquipoIngeniero: [registro?.numeroSeguroAseguramientoEquipoIngeniero ?? '', Validators.required],
      aseguradoraSeleccionado: [registro?.aseguradoraDTO?.idAseguradora ?? '', Validators.required],
      fechaHMSIniciacionAseguramientoEquipoIngeniero: [fechaParaInputDipli(registro?.fechaHMSIniciacionAseguramientoEquipoIngeniero) || fechaHoraActualParaInputDipli(), Validators.required],
      fechaHMSFinalizacionAseguramientoEquipoIngeniero: [fechaParaInputDipli(registro?.fechaHMSFinalizacionAseguramientoEquipoIngeniero) || fechaHoraActualParaInputDipli(), Validators.required],
      valorSolicitadoAseguramientoEquipoIngeniero: [registro?.valorSolicitadoAseguramientoEquipoIngeniero ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      numeroInventarioEquipoIngeniero: [String(registro?.equipoIngenieroDTO?.numeroInventarioEquipoIngeniero ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.aseguramientosEquiposIngenierosForm.disable();
    }
  }

  //MICROLISTADO DE EQUIPO DE INGENIEROS:
  abrirMicrolistadoEquiposIngenieros(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoEquiposIngenierosVisible = true; }
  cerrarMicrolistadoEquiposIngenieros(): void { this.modalMicrolistadoEquiposIngenierosVisible = false; }

  //RECIBE EL EQUIPO DE INGENIEROS ELEGIDO EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  equipoIngenieroSeleccionadoDelMicrolistado(equipoIngenieroSeleccionado: EquiposIngenierosI): void {
    this.equipoIngenieroSeleccionado = equipoIngenieroSeleccionado;
    this.aseguramientosEquiposIngenierosForm.patchValue({ numeroInventarioEquipoIngeniero: String(equipoIngenieroSeleccionado.numeroInventarioEquipoIngeniero ?? '') });
    this.aseguramientosEquiposIngenierosForm.get('numeroInventarioEquipoIngeniero')?.markAsTouched();
    this.cerrarMicrolistadoEquiposIngenieros();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.aseguramientosEquiposIngenierosForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.aseguramientosEquiposIngenierosForm.invalid || !this.equipoIngenieroSeleccionado) {
      this.aseguramientosEquiposIngenierosForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.aseguramientosEquiposIngenierosForm.getRawValue();
    const aseguradora = this.aseguradoras.find(item => item.idAseguradora === Number(valoresFormulario.aseguradoraSeleccionado)) ?? this.aseguramientoEquipoIngenieroData?.aseguradoraDTO;

    const aseguramientoEquipoIngeniero: AseguramientosEquiposIngenierosI = {
      idAseguramientoEquipoIngeniero: valoresFormulario.idAseguramientoEquipoIngeniero ?? undefined,
      numeroSeguroAseguramientoEquipoIngeniero: aMayusculasDipli(valoresFormulario.numeroSeguroAseguramientoEquipoIngeniero),
      aseguradoraDTO: aseguradora as AseguradorasI,
      fechaHMSIniciacionAseguramientoEquipoIngeniero: fechaParaBackendDipli(valoresFormulario.fechaHMSIniciacionAseguramientoEquipoIngeniero),
      fechaHMSFinalizacionAseguramientoEquipoIngeniero: fechaParaBackendDipli(valoresFormulario.fechaHMSFinalizacionAseguramientoEquipoIngeniero),
      valorSolicitadoAseguramientoEquipoIngeniero: String(valoresFormulario.valorSolicitadoAseguramientoEquipoIngeniero ?? '').trim(),
      equipoIngenieroDTO: this.equipoIngenieroSeleccionado as EquiposIngenierosI
    };
    this.guardar.emit(aseguramientoEquipoIngeniero);
  }

  confirmarEliminar(): void {
    const idAseguramientoEquipoIngeniero = this.aseguramientosEquiposIngenierosForm.getRawValue().idAseguramientoEquipoIngeniero;
    if (idAseguramientoEquipoIngeniero) {
      this.eliminar.emit(Number(idAseguramientoEquipoIngeniero));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
