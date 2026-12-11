import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AseguramientosLineasBlancasI } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/aseguramientos-lineas-blancas.interface';
import { AseguradorasI } from '../../../../../interfaces/seguros/seguros.interface';
import { TiposResponsabilidadesContractualesI } from '../../../../../interfaces/dipli/tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.interface';
import { EquiposIngenierosI } from '../../../../../interfaces/dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { MicrolistadoEquiposIngenierosComponent } from '../../../microlistado-equipos-ingenieros/microlistado-equipos-ingenieros.component';
import { aMayusculasDipli, fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR ASEGURAMIENTOS DE EQUIPOS DE LÍNEA BLANCA (TABLA_ASEGURAMIENTOS_LINEAS_BLANCAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//EL EQUIPO DE INGENIEROS SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-aseguramiento-linea-blanca',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoEquiposIngenierosComponent],
  templateUrl: './add-upd-del-aseguramiento-linea-blanca.component.html',
  styleUrl: './add-upd-del-aseguramiento-linea-blanca.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelAseguramientoLineaBlancaComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() aseguramientoLineaBlancaData: AseguramientosLineasBlancasI | null = null;
  @Input() aseguradoras: AseguradorasI[] = [];
  @Input() tiposResponsabilidadesContractuales: TiposResponsabilidadesContractualesI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<AseguramientosLineasBlancasI>();
  @Output() eliminar = new EventEmitter<number>();

  aseguramientosLineasBlancasForm!: FormGroup;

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
    if (changes['modo'] || changes['aseguramientoLineaBlancaData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.aseguramientoLineaBlancaData;
    this.equipoIngenieroSeleccionado = registro?.equipoIngenieroDTO ?? null;
    this.modalMicrolistadoEquiposIngenierosVisible = false;
    this.aseguramientosLineasBlancasForm = this.formBuilder.group({
      idAseguramientoLineaBlanca: [registro?.idAseguramientoLineaBlanca ?? null],
      numeroSeguroAseguramientoLineaBlanca: [registro?.numeroSeguroAseguramientoLineaBlanca ?? '', Validators.required],
      aseguradoraSeleccionado: [registro?.aseguradoraDTO?.idAseguradora ?? '', Validators.required],
      tipoResponsabilidadContractualSeleccionado: [registro?.tipoResponsabilidadContractualDTO?.idTipoResponsabilidadContractual ?? '', Validators.required],
      fechaHMSIniciacionAseguramientoLineaBlanca: [fechaParaInputDipli(registro?.fechaHMSIniciacionAseguramientoLineaBlanca) || fechaHoraActualParaInputDipli(), Validators.required],
      fechaHMSFinalizacionAseguramientoLineaBlanca: [fechaParaInputDipli(registro?.fechaHMSFinalizacionAseguramientoLineaBlanca) || fechaHoraActualParaInputDipli(), Validators.required],
      valorSolicitadoAseguramientoLineaBlanca: [registro?.valorSolicitadoAseguramientoLineaBlanca ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      numeroInventarioEquipoIngeniero: [String(registro?.equipoIngenieroDTO?.numeroInventarioEquipoIngeniero ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.aseguramientosLineasBlancasForm.disable();
    }
  }

  //MICROLISTADO DE EQUIPO DE INGENIEROS:
  abrirMicrolistadoEquiposIngenieros(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoEquiposIngenierosVisible = true; }
  cerrarMicrolistadoEquiposIngenieros(): void { this.modalMicrolistadoEquiposIngenierosVisible = false; }

  //RECIBE EL EQUIPO DE INGENIEROS ELEGIDO EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  equipoIngenieroSeleccionadoDelMicrolistado(equipoIngenieroSeleccionado: EquiposIngenierosI): void {
    this.equipoIngenieroSeleccionado = equipoIngenieroSeleccionado;
    this.aseguramientosLineasBlancasForm.patchValue({ numeroInventarioEquipoIngeniero: String(equipoIngenieroSeleccionado.numeroInventarioEquipoIngeniero ?? '') });
    this.aseguramientosLineasBlancasForm.get('numeroInventarioEquipoIngeniero')?.markAsTouched();
    this.cerrarMicrolistadoEquiposIngenieros();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.aseguramientosLineasBlancasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.aseguramientosLineasBlancasForm.invalid || !this.equipoIngenieroSeleccionado) {
      this.aseguramientosLineasBlancasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.aseguramientosLineasBlancasForm.getRawValue();
    const aseguradora = this.aseguradoras.find(item => item.idAseguradora === Number(valoresFormulario.aseguradoraSeleccionado)) ?? this.aseguramientoLineaBlancaData?.aseguradoraDTO;
    const tipoResponsabilidadContractual = this.tiposResponsabilidadesContractuales.find(item => item.idTipoResponsabilidadContractual === Number(valoresFormulario.tipoResponsabilidadContractualSeleccionado)) ?? this.aseguramientoLineaBlancaData?.tipoResponsabilidadContractualDTO;

    const aseguramientoLineaBlanca: AseguramientosLineasBlancasI = {
      idAseguramientoLineaBlanca: valoresFormulario.idAseguramientoLineaBlanca ?? undefined,
      numeroSeguroAseguramientoLineaBlanca: aMayusculasDipli(valoresFormulario.numeroSeguroAseguramientoLineaBlanca),
      aseguradoraDTO: aseguradora as AseguradorasI,
      tipoResponsabilidadContractualDTO: tipoResponsabilidadContractual as TiposResponsabilidadesContractualesI,
      fechaHMSIniciacionAseguramientoLineaBlanca: fechaParaBackendDipli(valoresFormulario.fechaHMSIniciacionAseguramientoLineaBlanca),
      fechaHMSFinalizacionAseguramientoLineaBlanca: fechaParaBackendDipli(valoresFormulario.fechaHMSFinalizacionAseguramientoLineaBlanca),
      valorSolicitadoAseguramientoLineaBlanca: String(valoresFormulario.valorSolicitadoAseguramientoLineaBlanca ?? '').trim(),
      equipoIngenieroDTO: this.equipoIngenieroSeleccionado as EquiposIngenierosI
    };
    this.guardar.emit(aseguramientoLineaBlanca);
  }

  confirmarEliminar(): void {
    const idAseguramientoLineaBlanca = this.aseguramientosLineasBlancasForm.getRawValue().idAseguramientoLineaBlanca;
    if (idAseguramientoLineaBlanca) {
      this.eliminar.emit(Number(idAseguramientoLineaBlanca));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
