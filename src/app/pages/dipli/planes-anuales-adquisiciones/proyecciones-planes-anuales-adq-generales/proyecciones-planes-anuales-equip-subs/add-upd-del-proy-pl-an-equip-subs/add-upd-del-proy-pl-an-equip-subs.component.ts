import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesEquipSubsI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-equip-subs/proyecciones-planes-anuales-equip-subs.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { EquiposIngenierosI } from '../../../../../../interfaces/dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { MicrolistadoEquiposIngenierosComponent } from '../../../../microlistado-equipos-ingenieros/microlistado-equipos-ingenieros.component';
import { aMayusculasDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS (TABLA_PROYECCIONES_PLANES_ANUALES_EQUIP_SUBS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//EL EQUIPO DE INGENIEROS SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-equip-subs',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoEquiposIngenierosComponent],
  templateUrl: './add-upd-del-proy-pl-an-equip-subs.component.html',
  styleUrl: './add-upd-del-proy-pl-an-equip-subs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnEquipSubsComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualEquipSubsData: ProyeccionesPlanesAnualesEquipSubsI | null = null;
  //LA PROYECCIÓN DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS SIEMPRE QUEDA ASOCIADA A LA PROYECCIÓN GENERAL DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesEquipSubsI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesEquipSubsForm!: FormGroup;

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
    if (changes['modo'] || changes['proyeccionPlanAnualEquipSubsData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualEquipSubsData;
    this.equipoIngenieroSeleccionado = registro?.equipoIngenieroDTO ?? null;
    this.modalMicrolistadoEquiposIngenierosVisible = false;
    this.proyeccionesPlanesAnualesEquipSubsForm = this.formBuilder.group({
      idProyeccionPlanAnualEquipSubs: [registro?.idProyeccionPlanAnualEquipSubs ?? null],
      nombreProyeccionPlanAnualEquipSubs: [registro?.nombreProyeccionPlanAnualEquipSubs ?? '', Validators.required],
      nombreYNumeroRubroProyeccionPlanAnualEquipSubs: [registro?.nombreYNumeroRubroProyeccionPlanAnualEquipSubs ?? '', Validators.required],
      valorSolicitadoProyeccionPlanAnualEquipSubs: [registro?.valorSolicitadoProyeccionPlanAnualEquipSubs ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      nombreBienOServicioProyeccionPlanAnualEquipSubs: [registro?.nombreBienOServicioProyeccionPlanAnualEquipSubs ?? '', Validators.required],
      numeroInventarioEquipoIngeniero: [String(registro?.equipoIngenieroDTO?.numeroInventarioEquipoIngeniero ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesEquipSubsForm.disable();
    }
  }

  //MICROLISTADO DE EQUIPO DE INGENIEROS:
  abrirMicrolistadoEquiposIngenieros(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoEquiposIngenierosVisible = true; }
  cerrarMicrolistadoEquiposIngenieros(): void { this.modalMicrolistadoEquiposIngenierosVisible = false; }

  //RECIBE EL EQUIPO DE INGENIEROS ELEGIDO EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  equipoIngenieroSeleccionadoDelMicrolistado(equipoIngenieroSeleccionado: EquiposIngenierosI): void {
    this.equipoIngenieroSeleccionado = equipoIngenieroSeleccionado;
    this.proyeccionesPlanesAnualesEquipSubsForm.patchValue({ numeroInventarioEquipoIngeniero: String(equipoIngenieroSeleccionado.numeroInventarioEquipoIngeniero ?? '') });
    this.proyeccionesPlanesAnualesEquipSubsForm.get('numeroInventarioEquipoIngeniero')?.markAsTouched();
    this.cerrarMicrolistadoEquiposIngenieros();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesEquipSubsForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesEquipSubsForm.invalid || !this.equipoIngenieroSeleccionado) {
      this.proyeccionesPlanesAnualesEquipSubsForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesEquipSubsForm.getRawValue();

    const proyeccionPlanAnualEquipSubs: ProyeccionesPlanesAnualesEquipSubsI = {
      idProyeccionPlanAnualEquipSubs: valoresFormulario.idProyeccionPlanAnualEquipSubs ?? undefined,
      nombreProyeccionPlanAnualEquipSubs: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualEquipSubs),
      nombreYNumeroRubroProyeccionPlanAnualEquipSubs: aMayusculasDipli(valoresFormulario.nombreYNumeroRubroProyeccionPlanAnualEquipSubs),
      valorSolicitadoProyeccionPlanAnualEquipSubs: String(valoresFormulario.valorSolicitadoProyeccionPlanAnualEquipSubs ?? '').trim(),
      nombreBienOServicioProyeccionPlanAnualEquipSubs: aMayusculasDipli(valoresFormulario.nombreBienOServicioProyeccionPlanAnualEquipSubs),
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoProyPlAnNecEquipSubs: this.proyeccionPlanAnualEquipSubsData?.nombreArchivoDocumentoAnexoProyPlAnNecEquipSubs ?? null,
      equipoIngenieroDTO: this.equipoIngenieroSeleccionado as EquiposIngenierosI,
      proyeccionPlanAnualAdqGeneralDTO: this.proyeccionPlanAnualAdqGeneral
    };
    this.guardar.emit(proyeccionPlanAnualEquipSubs);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualEquipSubs = this.proyeccionesPlanesAnualesEquipSubsForm.getRawValue().idProyeccionPlanAnualEquipSubs;
    if (idProyeccionPlanAnualEquipSubs) {
      this.eliminar.emit(Number(idProyeccionPlanAnualEquipSubs));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
