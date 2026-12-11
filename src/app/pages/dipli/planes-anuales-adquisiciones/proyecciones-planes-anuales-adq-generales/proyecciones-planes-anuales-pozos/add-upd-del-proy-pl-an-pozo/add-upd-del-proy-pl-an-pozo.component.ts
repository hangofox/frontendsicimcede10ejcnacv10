import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesPozosI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-pozos/proyecciones-planes-anuales-pozos.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { TiposMantenimientosPozosI } from '../../../../../../interfaces/dipli/tipos-mantenimientos-pozos/tipos-mantenimientos-pozos.interface';
import { InfraestructurasI } from '../../../../../../interfaces/digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { MicrolistadoInfraestructurasComponent } from '../../../../microlistado-infraestructuras/microlistado-infraestructuras.component';
import { aMayusculasDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE POZOS (TABLA_PROYECCIONES_PLANES_ANUALES_POZOS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//LA INFRAESTRUCTURA SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-pozo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoInfraestructurasComponent],
  templateUrl: './add-upd-del-proy-pl-an-pozo.component.html',
  styleUrl: './add-upd-del-proy-pl-an-pozo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnPozoComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualPozoData: ProyeccionesPlanesAnualesPozosI | null = null;
  //LA PROYECCIÓN DE POZO SIEMPRE QUEDA ASOCIADA A LA PROYECCIÓN GENERAL DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;
  @Input() tiposMantenimientosPozos: TiposMantenimientosPozosI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesPozosI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesPozosForm!: FormGroup;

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
    if (changes['modo'] || changes['proyeccionPlanAnualPozoData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualPozoData;
    this.infraestructuraSeleccionada = registro?.infraestructuraDTO ?? null;
    this.modalMicrolistadoInfraestructurasVisible = false;
    this.proyeccionesPlanesAnualesPozosForm = this.formBuilder.group({
      idProyeccionPlanAnualPozo: [registro?.idProyeccionPlanAnualPozo ?? null],
      nombreProyeccionPlanAnualPozo: [registro?.nombreProyeccionPlanAnualPozo ?? '', Validators.required],
      nombreYNumeroRubroProyeccionPlanAnualPozo: [registro?.nombreYNumeroRubroProyeccionPlanAnualPozo ?? '', Validators.required],
      valorSolicitadoProyeccionPlanAnualPozo: [registro?.valorSolicitadoProyeccionPlanAnualPozo ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      nombreBienOServicioProyeccionPlanAnualPozo: [registro?.nombreBienOServicioProyeccionPlanAnualPozo ?? '', Validators.required],
      tipoMantenimientoPozoSeleccionado: [registro?.tipoMantenimientoPozoDTO?.idTipoMantenimientoPozo ?? '', Validators.required],
      numeroInventarioInfraestructura: [String(registro?.infraestructuraDTO?.numeroInventarioInfraestructura ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesPozosForm.disable();
    }
  }

  //MICROLISTADO DE INFRAESTRUCTURA:
  abrirMicrolistadoInfraestructuras(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoInfraestructurasVisible = true; }
  cerrarMicrolistadoInfraestructuras(): void { this.modalMicrolistadoInfraestructurasVisible = false; }

  //RECIBE LA INFRAESTRUCTURA ELEGIDA EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  infraestructuraSeleccionadaDelMicrolistado(infraestructuraSeleccionada: InfraestructurasI): void {
    this.infraestructuraSeleccionada = infraestructuraSeleccionada;
    this.proyeccionesPlanesAnualesPozosForm.patchValue({ numeroInventarioInfraestructura: String(infraestructuraSeleccionada.numeroInventarioInfraestructura ?? '') });
    this.proyeccionesPlanesAnualesPozosForm.get('numeroInventarioInfraestructura')?.markAsTouched();
    this.cerrarMicrolistadoInfraestructuras();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesPozosForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesPozosForm.invalid || !this.infraestructuraSeleccionada) {
      this.proyeccionesPlanesAnualesPozosForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesPozosForm.getRawValue();
    const tipoMantenimientoPozo = this.tiposMantenimientosPozos.find(item => item.idTipoMantenimientoPozo === Number(valoresFormulario.tipoMantenimientoPozoSeleccionado)) ?? this.proyeccionPlanAnualPozoData?.tipoMantenimientoPozoDTO;

    const proyeccionPlanAnualPozo: ProyeccionesPlanesAnualesPozosI = {
      idProyeccionPlanAnualPozo: valoresFormulario.idProyeccionPlanAnualPozo ?? undefined,
      nombreProyeccionPlanAnualPozo: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualPozo),
      nombreYNumeroRubroProyeccionPlanAnualPozo: aMayusculasDipli(valoresFormulario.nombreYNumeroRubroProyeccionPlanAnualPozo),
      valorSolicitadoProyeccionPlanAnualPozo: String(valoresFormulario.valorSolicitadoProyeccionPlanAnualPozo ?? '').trim(),
      nombreBienOServicioProyeccionPlanAnualPozo: aMayusculasDipli(valoresFormulario.nombreBienOServicioProyeccionPlanAnualPozo),
      tipoMantenimientoPozoDTO: tipoMantenimientoPozo as TiposMantenimientosPozosI,
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoCotizProyPlAnPozo: this.proyeccionPlanAnualPozoData?.nombreArchivoDocumentoAnexoCotizProyPlAnPozo ?? null,
      infraestructuraDTO: this.infraestructuraSeleccionada as InfraestructurasI,
      proyeccionPlanAnualAdqGeneralDTO: this.proyeccionPlanAnualAdqGeneral
    };
    this.guardar.emit(proyeccionPlanAnualPozo);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualPozo = this.proyeccionesPlanesAnualesPozosForm.getRawValue().idProyeccionPlanAnualPozo;
    if (idProyeccionPlanAnualPozo) {
      this.eliminar.emit(Number(idProyeccionPlanAnualPozo));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
