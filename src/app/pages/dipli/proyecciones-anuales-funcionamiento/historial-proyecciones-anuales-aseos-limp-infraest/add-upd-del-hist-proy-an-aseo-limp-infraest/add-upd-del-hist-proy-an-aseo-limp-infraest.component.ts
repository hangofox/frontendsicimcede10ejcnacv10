import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { HistorialProyeccionesAnualesAseosLimpInfraestI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/historial-proyecciones-anuales-aseos-limp-infraest.interface';
import { InfraestructurasI } from '../../../../../interfaces/digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { MicrolistadoInfraestructurasComponent } from '../../../microlistado-infraestructuras/microlistado-infraestructuras.component';
import { aMayusculasDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE ASEOS Y LIMPIEZAS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ASEOS_LIMP_INFRAEST). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//LA INFRAESTRUCTURA SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-hist-proy-an-aseo-limp-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoInfraestructurasComponent],
  templateUrl: './add-upd-del-hist-proy-an-aseo-limp-infraest.component.html',
  styleUrl: './add-upd-del-hist-proy-an-aseo-limp-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelHistProyAnAseoLimpInfraestComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() historialProyeccionAnualAseoLimpInfraestData: HistorialProyeccionesAnualesAseosLimpInfraestI | null = null;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<HistorialProyeccionesAnualesAseosLimpInfraestI>();
  @Output() eliminar = new EventEmitter<number>();

  historialesProyeccionesAnualesAseosLimpInfraestForm!: FormGroup;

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
    if (changes['modo'] || changes['historialProyeccionAnualAseoLimpInfraestData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.historialProyeccionAnualAseoLimpInfraestData;
    this.infraestructuraSeleccionada = registro?.infraestructuraDTO ?? null;
    this.modalMicrolistadoInfraestructurasVisible = false;
    this.historialesProyeccionesAnualesAseosLimpInfraestForm = this.formBuilder.group({
      idHistorialProyeccionAnualAseoLimpInfraest: [registro?.idHistorialProyeccionAnualAseoLimpInfraest ?? null],
      numRegHistorialProyeccionAnualAseoLimpInfraest: [registro?.numRegHistorialProyeccionAnualAseoLimpInfraest ?? '', Validators.required],
      valorContratoHistorialProyeccionAnualAseoLimpInfraest: [registro?.valorContratoHistorialProyeccionAnualAseoLimpInfraest ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      numeroPersonalHumanoHistProyAnAseoLimpInfraest: [registro?.numeroPersonalHumanoHistProyAnAseoLimpInfraest ?? '', [Validators.required, Validators.pattern(/^\d+$/)]],
      numeroInventarioInfraestructura: [String(registro?.infraestructuraDTO?.numeroInventarioInfraestructura ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.historialesProyeccionesAnualesAseosLimpInfraestForm.disable();
    }
  }

  //MICROLISTADO DE INFRAESTRUCTURA:
  abrirMicrolistadoInfraestructuras(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoInfraestructurasVisible = true; }
  cerrarMicrolistadoInfraestructuras(): void { this.modalMicrolistadoInfraestructurasVisible = false; }

  //RECIBE LA INFRAESTRUCTURA ELEGIDA EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  infraestructuraSeleccionadaDelMicrolistado(infraestructuraSeleccionada: InfraestructurasI): void {
    this.infraestructuraSeleccionada = infraestructuraSeleccionada;
    this.historialesProyeccionesAnualesAseosLimpInfraestForm.patchValue({ numeroInventarioInfraestructura: String(infraestructuraSeleccionada.numeroInventarioInfraestructura ?? '') });
    this.historialesProyeccionesAnualesAseosLimpInfraestForm.get('numeroInventarioInfraestructura')?.markAsTouched();
    this.cerrarMicrolistadoInfraestructuras();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.historialesProyeccionesAnualesAseosLimpInfraestForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.historialesProyeccionesAnualesAseosLimpInfraestForm.invalid || !this.infraestructuraSeleccionada) {
      this.historialesProyeccionesAnualesAseosLimpInfraestForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.historialesProyeccionesAnualesAseosLimpInfraestForm.getRawValue();

    const historialProyeccionAnualAseoLimpInfraest: HistorialProyeccionesAnualesAseosLimpInfraestI = {
      idHistorialProyeccionAnualAseoLimpInfraest: valoresFormulario.idHistorialProyeccionAnualAseoLimpInfraest ?? undefined,
      numRegHistorialProyeccionAnualAseoLimpInfraest: aMayusculasDipli(valoresFormulario.numRegHistorialProyeccionAnualAseoLimpInfraest),
      valorContratoHistorialProyeccionAnualAseoLimpInfraest: String(valoresFormulario.valorContratoHistorialProyeccionAnualAseoLimpInfraest ?? '').trim(),
      numeroPersonalHumanoHistProyAnAseoLimpInfraest: String(valoresFormulario.numeroPersonalHumanoHistProyAnAseoLimpInfraest ?? '').trim(),
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoContratHistProyAnAseoLimpInfraest: this.historialProyeccionAnualAseoLimpInfraestData?.nombreArchivoDocumentoAnexoContratHistProyAnAseoLimpInfraest ?? null,
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoCotizHistProyAnAseoLimpInfraest: this.historialProyeccionAnualAseoLimpInfraestData?.nombreArchivoDocumentoAnexoCotizHistProyAnAseoLimpInfraest ?? null,
      infraestructuraDTO: this.infraestructuraSeleccionada as InfraestructurasI
    };
    this.guardar.emit(historialProyeccionAnualAseoLimpInfraest);
  }

  confirmarEliminar(): void {
    const idHistorialProyeccionAnualAseoLimpInfraest = this.historialesProyeccionesAnualesAseosLimpInfraestForm.getRawValue().idHistorialProyeccionAnualAseoLimpInfraest;
    if (idHistorialProyeccionAnualAseoLimpInfraest) {
      this.eliminar.emit(Number(idHistorialProyeccionAnualAseoLimpInfraest));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
