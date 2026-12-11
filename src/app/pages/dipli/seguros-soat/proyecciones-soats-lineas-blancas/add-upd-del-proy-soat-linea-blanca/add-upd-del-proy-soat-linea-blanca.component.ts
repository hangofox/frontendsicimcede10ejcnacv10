import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesSoatsLineasBlancasI } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/proyecciones-soats-lineas-blancas.interface';
import { EquiposIngenierosI } from '../../../../../interfaces/dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { MicrolistadoEquiposIngenierosComponent } from '../../../microlistado-equipos-ingenieros/microlistado-equipos-ingenieros.component';
import { fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE SOAT (TABLA_PROYECCIONES_SOATS_LINEAS_BLANCAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//EL EQUIPO DE INGENIEROS SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-proy-soat-linea-blanca',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoEquiposIngenierosComponent],
  templateUrl: './add-upd-del-proy-soat-linea-blanca.component.html',
  styleUrl: './add-upd-del-proy-soat-linea-blanca.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProySoatLineaBlancaComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionSoatLineaBlancaData: ProyeccionesSoatsLineasBlancasI | null = null;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesSoatsLineasBlancasI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesSoatsLineasBlancasForm!: FormGroup;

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
    if (changes['modo'] || changes['proyeccionSoatLineaBlancaData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionSoatLineaBlancaData;
    this.equipoIngenieroSeleccionado = registro?.equipoIngenieroDTO ?? null;
    this.modalMicrolistadoEquiposIngenierosVisible = false;
    this.proyeccionesSoatsLineasBlancasForm = this.formBuilder.group({
      idProyeccionSoatLineaBlanca: [registro?.idProyeccionSoatLineaBlanca ?? null],
      valorSolicitadoProyeccionSoatLineaBlanca: [registro?.valorSolicitadoProyeccionSoatLineaBlanca ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      fechaHMSProyeccionSoatLineaBlanca: [fechaParaInputDipli(registro?.fechaHMSProyeccionSoatLineaBlanca) || fechaHoraActualParaInputDipli(), Validators.required],
      numeroInventarioEquipoIngeniero: [String(registro?.equipoIngenieroDTO?.numeroInventarioEquipoIngeniero ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesSoatsLineasBlancasForm.disable();
    }
  }

  //MICROLISTADO DE EQUIPO DE INGENIEROS:
  abrirMicrolistadoEquiposIngenieros(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoEquiposIngenierosVisible = true; }
  cerrarMicrolistadoEquiposIngenieros(): void { this.modalMicrolistadoEquiposIngenierosVisible = false; }

  //RECIBE EL EQUIPO DE INGENIEROS ELEGIDO EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  equipoIngenieroSeleccionadoDelMicrolistado(equipoIngenieroSeleccionado: EquiposIngenierosI): void {
    this.equipoIngenieroSeleccionado = equipoIngenieroSeleccionado;
    this.proyeccionesSoatsLineasBlancasForm.patchValue({ numeroInventarioEquipoIngeniero: String(equipoIngenieroSeleccionado.numeroInventarioEquipoIngeniero ?? '') });
    this.proyeccionesSoatsLineasBlancasForm.get('numeroInventarioEquipoIngeniero')?.markAsTouched();
    this.cerrarMicrolistadoEquiposIngenieros();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesSoatsLineasBlancasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesSoatsLineasBlancasForm.invalid || !this.equipoIngenieroSeleccionado) {
      this.proyeccionesSoatsLineasBlancasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesSoatsLineasBlancasForm.getRawValue();

    const proyeccionSoatLineaBlanca: ProyeccionesSoatsLineasBlancasI = {
      idProyeccionSoatLineaBlanca: valoresFormulario.idProyeccionSoatLineaBlanca ?? undefined,
      valorSolicitadoProyeccionSoatLineaBlanca: String(valoresFormulario.valorSolicitadoProyeccionSoatLineaBlanca ?? '').trim(),
      fechaHMSProyeccionSoatLineaBlanca: fechaParaBackendDipli(valoresFormulario.fechaHMSProyeccionSoatLineaBlanca),
      equipoIngenieroDTO: this.equipoIngenieroSeleccionado as EquiposIngenierosI
    };
    this.guardar.emit(proyeccionSoatLineaBlanca);
  }

  confirmarEliminar(): void {
    const idProyeccionSoatLineaBlanca = this.proyeccionesSoatsLineasBlancasForm.getRawValue().idProyeccionSoatLineaBlanca;
    if (idProyeccionSoatLineaBlanca) {
      this.eliminar.emit(Number(idProyeccionSoatLineaBlanca));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
