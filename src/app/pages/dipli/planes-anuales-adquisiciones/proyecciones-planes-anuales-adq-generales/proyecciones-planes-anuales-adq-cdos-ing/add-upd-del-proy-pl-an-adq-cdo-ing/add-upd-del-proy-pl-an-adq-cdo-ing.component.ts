import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqCdosIngI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { DestinacionesMantenimientosCdosIngI } from '../../../../../../interfaces/dipli/destinaciones-mantenimientos-cdos-ing/destinaciones-mantenimientos-cdos-ing.interface';
import { InfraestructurasI } from '../../../../../../interfaces/digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { MicrolistadoInfraestructurasComponent } from '../../../../microlistado-infraestructuras/microlistado-infraestructuras.component';
import { aMayusculasDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_CDOS_ING). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//LA INFRAESTRUCTURA SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-adq-cdo-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoInfraestructurasComponent],
  templateUrl: './add-upd-del-proy-pl-an-adq-cdo-ing.component.html',
  styleUrl: './add-upd-del-proy-pl-an-adq-cdo-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnAdqCdoIngComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualAdqCdoIngData: ProyeccionesPlanesAnualesAdqCdosIngI | null = null;
  //LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS SIEMPRE QUEDA ASOCIADA A LA PROYECCIÓN GENERAL DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;
  @Input() destinacionesMantenimientosCdosIng: DestinacionesMantenimientosCdosIngI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesAdqCdosIngI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesAdqCdosIngForm!: FormGroup;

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
    if (changes['modo'] || changes['proyeccionPlanAnualAdqCdoIngData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualAdqCdoIngData;
    this.infraestructuraSeleccionada = registro?.infraestructuraDTO ?? null;
    this.modalMicrolistadoInfraestructurasVisible = false;
    this.proyeccionesPlanesAnualesAdqCdosIngForm = this.formBuilder.group({
      idProyeccionPlanAnualAdqCdoIng: [registro?.idProyeccionPlanAnualAdqCdoIng ?? null],
      nombreProyeccionPlanAnualAdqCdoIng: [registro?.nombreProyeccionPlanAnualAdqCdoIng ?? '', Validators.required],
      valorSolicitadoProyeccionPlanAnualAdqCdoIng: [registro?.valorSolicitadoProyeccionPlanAnualAdqCdoIng ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      destinacionMantenimientoCdoIngSeleccionado: [registro?.destinacionMantenimientoCdoIngDTO?.idDestinacionMantenimientoCdoIng ?? '', Validators.required],
      numeroInventarioInfraestructura: [String(registro?.infraestructuraDTO?.numeroInventarioInfraestructura ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesAdqCdosIngForm.disable();
    }
  }

  //MICROLISTADO DE INFRAESTRUCTURA:
  abrirMicrolistadoInfraestructuras(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoInfraestructurasVisible = true; }
  cerrarMicrolistadoInfraestructuras(): void { this.modalMicrolistadoInfraestructurasVisible = false; }

  //RECIBE LA INFRAESTRUCTURA ELEGIDA EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  infraestructuraSeleccionadaDelMicrolistado(infraestructuraSeleccionada: InfraestructurasI): void {
    this.infraestructuraSeleccionada = infraestructuraSeleccionada;
    this.proyeccionesPlanesAnualesAdqCdosIngForm.patchValue({ numeroInventarioInfraestructura: String(infraestructuraSeleccionada.numeroInventarioInfraestructura ?? '') });
    this.proyeccionesPlanesAnualesAdqCdosIngForm.get('numeroInventarioInfraestructura')?.markAsTouched();
    this.cerrarMicrolistadoInfraestructuras();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesAdqCdosIngForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesAdqCdosIngForm.invalid || !this.infraestructuraSeleccionada) {
      this.proyeccionesPlanesAnualesAdqCdosIngForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesAdqCdosIngForm.getRawValue();
    const destinacionMantenimientoCdoIng = this.destinacionesMantenimientosCdosIng.find(item => item.idDestinacionMantenimientoCdoIng === Number(valoresFormulario.destinacionMantenimientoCdoIngSeleccionado)) ?? this.proyeccionPlanAnualAdqCdoIngData?.destinacionMantenimientoCdoIngDTO;

    const proyeccionPlanAnualAdqCdoIng: ProyeccionesPlanesAnualesAdqCdosIngI = {
      idProyeccionPlanAnualAdqCdoIng: valoresFormulario.idProyeccionPlanAnualAdqCdoIng ?? undefined,
      nombreProyeccionPlanAnualAdqCdoIng: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualAdqCdoIng),
      valorSolicitadoProyeccionPlanAnualAdqCdoIng: String(valoresFormulario.valorSolicitadoProyeccionPlanAnualAdqCdoIng ?? '').trim(),
      destinacionMantenimientoCdoIngDTO: destinacionMantenimientoCdoIng as DestinacionesMantenimientosCdosIngI,
      infraestructuraDTO: this.infraestructuraSeleccionada as InfraestructurasI,
      proyeccionPlanAnualAdqGeneralDTO: this.proyeccionPlanAnualAdqGeneral
    };
    this.guardar.emit(proyeccionPlanAnualAdqCdoIng);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualAdqCdoIng = this.proyeccionesPlanesAnualesAdqCdosIngForm.getRawValue().idProyeccionPlanAnualAdqCdoIng;
    if (idProyeccionPlanAnualAdqCdoIng) {
      this.eliminar.emit(Number(idProyeccionPlanAnualAdqCdoIng));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
