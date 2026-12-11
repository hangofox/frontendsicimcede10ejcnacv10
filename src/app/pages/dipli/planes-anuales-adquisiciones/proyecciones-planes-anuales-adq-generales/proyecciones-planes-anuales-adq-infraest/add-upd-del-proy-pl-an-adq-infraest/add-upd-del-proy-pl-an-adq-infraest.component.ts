import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqInfraestI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-infraest/proyecciones-planes-anuales-adq-infraest.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { InfraestructurasI } from '../../../../../../interfaces/digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { MicrolistadoInfraestructurasComponent } from '../../../../microlistado-infraestructuras/microlistado-infraestructuras.component';
import { aMayusculasDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE INFRAESTRUCTURAS (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_INFRAEST). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//LA INFRAESTRUCTURA SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-adq-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoInfraestructurasComponent],
  templateUrl: './add-upd-del-proy-pl-an-adq-infraest.component.html',
  styleUrl: './add-upd-del-proy-pl-an-adq-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnAdqInfraestComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualAdqInfraestData: ProyeccionesPlanesAnualesAdqInfraestI | null = null;
  //LA PROYECCIÓN DE INFRAESTRUCTURA SIEMPRE QUEDA ASOCIADA A LA PROYECCIÓN GENERAL DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesAdqInfraestI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesAdqInfraestForm!: FormGroup;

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
    if (changes['modo'] || changes['proyeccionPlanAnualAdqInfraestData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualAdqInfraestData;
    this.infraestructuraSeleccionada = registro?.infraestructuraDTO ?? null;
    this.modalMicrolistadoInfraestructurasVisible = false;
    this.proyeccionesPlanesAnualesAdqInfraestForm = this.formBuilder.group({
      idProyeccionPlanAnualAdqInfraest: [registro?.idProyeccionPlanAnualAdqInfraest ?? null],
      nombreProyeccionPlanAnualInfraest: [registro?.nombreProyeccionPlanAnualInfraest ?? '', Validators.required],
      numeroInventarioInfraestructura: [String(registro?.infraestructuraDTO?.numeroInventarioInfraestructura ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesAdqInfraestForm.disable();
    }
  }

  //MICROLISTADO DE INFRAESTRUCTURA:
  abrirMicrolistadoInfraestructuras(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoInfraestructurasVisible = true; }
  cerrarMicrolistadoInfraestructuras(): void { this.modalMicrolistadoInfraestructurasVisible = false; }

  //RECIBE LA INFRAESTRUCTURA ELEGIDA EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  infraestructuraSeleccionadaDelMicrolistado(infraestructuraSeleccionada: InfraestructurasI): void {
    this.infraestructuraSeleccionada = infraestructuraSeleccionada;
    this.proyeccionesPlanesAnualesAdqInfraestForm.patchValue({ numeroInventarioInfraestructura: String(infraestructuraSeleccionada.numeroInventarioInfraestructura ?? '') });
    this.proyeccionesPlanesAnualesAdqInfraestForm.get('numeroInventarioInfraestructura')?.markAsTouched();
    this.cerrarMicrolistadoInfraestructuras();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesAdqInfraestForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesAdqInfraestForm.invalid || !this.infraestructuraSeleccionada) {
      this.proyeccionesPlanesAnualesAdqInfraestForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesAdqInfraestForm.getRawValue();

    const proyeccionPlanAnualAdqInfraest: ProyeccionesPlanesAnualesAdqInfraestI = {
      idProyeccionPlanAnualAdqInfraest: valoresFormulario.idProyeccionPlanAnualAdqInfraest ?? undefined,
      nombreProyeccionPlanAnualInfraest: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualInfraest),
      infraestructuraDTO: this.infraestructuraSeleccionada as InfraestructurasI,
      proyeccionPlanAnualAdqGeneralDTO: this.proyeccionPlanAnualAdqGeneral
    };
    this.guardar.emit(proyeccionPlanAnualAdqInfraest);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualAdqInfraest = this.proyeccionesPlanesAnualesAdqInfraestForm.getRawValue().idProyeccionPlanAnualAdqInfraest;
    if (idProyeccionPlanAnualAdqInfraest) {
      this.eliminar.emit(Number(idProyeccionPlanAnualAdqInfraest));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
