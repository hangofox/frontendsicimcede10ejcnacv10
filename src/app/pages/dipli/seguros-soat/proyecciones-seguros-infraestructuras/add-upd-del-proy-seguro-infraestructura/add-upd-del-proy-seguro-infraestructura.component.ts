import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesSegurosInfraestructurasI } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { InfraestructurasI } from '../../../../../interfaces/digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { MicrolistadoInfraestructurasComponent } from '../../../microlistado-infraestructuras/microlistado-infraestructuras.component';
import {  } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE SEGUROS DE INFRAESTRUCTURAS (TABLA_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//LA INFRAESTRUCTURA SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-proy-seguro-infraestructura',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoInfraestructurasComponent],
  templateUrl: './add-upd-del-proy-seguro-infraestructura.component.html',
  styleUrl: './add-upd-del-proy-seguro-infraestructura.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProySeguroInfraestructuraComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionSeguroInfraestructuraData: ProyeccionesSegurosInfraestructurasI | null = null;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesSegurosInfraestructurasI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesSegurosInfraestructurasForm!: FormGroup;

  //LA INFRAESTRUCTURA ELEGIDA EN EL MICROLISTADO (O, AL MODIFICAR, LA DEL REGISTRO):
  infraestructuraSeleccionada: InfraestructurasI | null = null;
  modalMicrolistadoInfraestructurasVisible = false;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['proyeccionSeguroInfraestructuraData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionSeguroInfraestructuraData;
    this.infraestructuraSeleccionada = registro?.infraestructuraDTO ?? null;
    this.modalMicrolistadoInfraestructurasVisible = false;
    this.proyeccionesSegurosInfraestructurasForm = this.formBuilder.group({
      idProyeccionSeguroInfraestructura: [registro?.idProyeccionSeguroInfraestructura ?? null],
      valorSolicitadoProySegInfraest: [registro?.valorSolicitadoProySegInfraest ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      valorSolicitadoTodoRiesgoProySegInfraest: [registro?.valorSolicitadoTodoRiesgoProySegInfraest ?? '', [Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      valorSolicitadoRenegociacionProySegInfraest: [registro?.valorSolicitadoRenegociacionProySegInfraest ?? '', [Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      numeroInventarioInfraestructura: [String(registro?.infraestructuraDTO?.numeroInventarioInfraestructura ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesSegurosInfraestructurasForm.disable();
    }
  }

  //MICROLISTADO DE INFRAESTRUCTURA:
  abrirMicrolistadoInfraestructuras(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoInfraestructurasVisible = true; }
  cerrarMicrolistadoInfraestructuras(): void { this.modalMicrolistadoInfraestructurasVisible = false; }

  //RECIBE LA INFRAESTRUCTURA ELEGIDA EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  infraestructuraSeleccionadaDelMicrolistado(infraestructuraSeleccionada: InfraestructurasI): void {
    this.infraestructuraSeleccionada = infraestructuraSeleccionada;
    this.proyeccionesSegurosInfraestructurasForm.patchValue({ numeroInventarioInfraestructura: String(infraestructuraSeleccionada.numeroInventarioInfraestructura ?? '') });
    this.proyeccionesSegurosInfraestructurasForm.get('numeroInventarioInfraestructura')?.markAsTouched();
    this.cerrarMicrolistadoInfraestructuras();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesSegurosInfraestructurasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesSegurosInfraestructurasForm.invalid || !this.infraestructuraSeleccionada) {
      this.proyeccionesSegurosInfraestructurasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesSegurosInfraestructurasForm.getRawValue();

    const proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI = {
      idProyeccionSeguroInfraestructura: valoresFormulario.idProyeccionSeguroInfraestructura ?? undefined,
      valorSolicitadoProySegInfraest: String(valoresFormulario.valorSolicitadoProySegInfraest ?? '').trim(),
      valorSolicitadoTodoRiesgoProySegInfraest: String(valoresFormulario.valorSolicitadoTodoRiesgoProySegInfraest ?? '').trim(),
      valorSolicitadoRenegociacionProySegInfraest: String(valoresFormulario.valorSolicitadoRenegociacionProySegInfraest ?? '').trim(),
      infraestructuraDTO: this.infraestructuraSeleccionada as InfraestructurasI
    };
    this.guardar.emit(proyeccionSeguroInfraestructura);
  }

  confirmarEliminar(): void {
    const idProyeccionSeguroInfraestructura = this.proyeccionesSegurosInfraestructurasForm.getRawValue().idProyeccionSeguroInfraestructura;
    if (idProyeccionSeguroInfraestructura) {
      this.eliminar.emit(Number(idProyeccionSeguroInfraestructura));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
