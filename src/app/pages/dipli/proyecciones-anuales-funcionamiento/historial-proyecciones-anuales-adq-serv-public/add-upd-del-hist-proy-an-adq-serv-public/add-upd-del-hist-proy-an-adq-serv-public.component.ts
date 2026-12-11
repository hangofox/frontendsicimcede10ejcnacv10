import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { HistorialProyeccionesAnualesAdqServPublicI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/historial-proyecciones-anuales-adq-serv-public.interface';
import { TiposServiciosPublicosI } from '../../../../../interfaces/dipli/tipos-servicios-publicos/tipos-servicios-publicos.interface';
import { UnidadesMilitaresI } from '../../../../../interfaces/panel-control/unidades-militares/unidades-militares.interface';
import { InfraestructurasI } from '../../../../../interfaces/digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { MicrolistadoInfraestructurasComponent } from '../../../microlistado-infraestructuras/microlistado-infraestructuras.component';
import { aMayusculasDipli, fechaHoraActualParaInputDipli, fechaParaBackendDipli, fechaParaInputDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PAGOS DE SERVICIOS PÚBLICOS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_SERV_PUBLIC). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent;
//LA INFRAESTRUCTURA SE ELIGE EN EL MICROLISTADO QUE SE ABRE CON [?] — MISMO PATRÓN QUE AddUpdDelProyTecnicomecEquipTranspComponent:
@Component({
  selector: 'app-add-upd-del-hist-proy-an-adq-serv-public',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoInfraestructurasComponent],
  templateUrl: './add-upd-del-hist-proy-an-adq-serv-public.component.html',
  styleUrl: './add-upd-del-hist-proy-an-adq-serv-public.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelHistProyAnAdqServPublicComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() historialProyeccionAnualAdqServPublicData: HistorialProyeccionesAnualesAdqServPublicI | null = null;
  @Input() tiposServiciosPublicos: TiposServiciosPublicosI[] = [];
  @Input() unidadesMilitares: UnidadesMilitaresI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<HistorialProyeccionesAnualesAdqServPublicI>();
  @Output() eliminar = new EventEmitter<number>();

  historialesProyeccionesAnualesAdqServPublicForm!: FormGroup;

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
    if (changes['modo'] || changes['historialProyeccionAnualAdqServPublicData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.historialProyeccionAnualAdqServPublicData;
    this.infraestructuraSeleccionada = registro?.infraestructuraDTO ?? null;
    this.modalMicrolistadoInfraestructurasVisible = false;
    this.historialesProyeccionesAnualesAdqServPublicForm = this.formBuilder.group({
      idHistorialProyeccionAnualAdqServPublic: [registro?.idHistorialProyeccionAnualAdqServPublic ?? null],
      numRegHistorialProyeccionAnualAdqServPublic: [registro?.numRegHistorialProyeccionAnualAdqServPublic ?? '', Validators.required],
      tipoServicioPublicoSeleccionado: [registro?.tipoServicioPublicoDTO?.idTipoServicioPublico ?? '', Validators.required],
      valorTotalHistorialPagoAnualAdqServPublic: [registro?.valorTotalHistorialPagoAnualAdqServPublic ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      fechaHMSHistorialPagoAnualAdqServPublic: [fechaParaInputDipli(registro?.fechaHMSHistorialPagoAnualAdqServPublic) || fechaHoraActualParaInputDipli(), Validators.required],
      telefonoHistorialPagoAnualAdqServPublic: [registro?.telefonoHistorialPagoAnualAdqServPublic ?? ''],
      movilHistorialPagoAnualAdqServPublic: [registro?.movilHistorialPagoAnualAdqServPublic ?? ''],
      unidadMilitarSeleccionado: [registro?.unidadMilitarDTO?.idUnidadMilitar ?? '', Validators.required],
      numeroInventarioInfraestructura: [String(registro?.infraestructuraDTO?.numeroInventarioInfraestructura ?? ''), Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.historialesProyeccionesAnualesAdqServPublicForm.disable();
    }
  }

  //MICROLISTADO DE INFRAESTRUCTURA:
  abrirMicrolistadoInfraestructuras(): void { if (!this.banderaCrudEliminar) this.modalMicrolistadoInfraestructurasVisible = true; }
  cerrarMicrolistadoInfraestructuras(): void { this.modalMicrolistadoInfraestructurasVisible = false; }

  //RECIBE LA INFRAESTRUCTURA ELEGIDA EN EL MICROLISTADO Y DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  infraestructuraSeleccionadaDelMicrolistado(infraestructuraSeleccionada: InfraestructurasI): void {
    this.infraestructuraSeleccionada = infraestructuraSeleccionada;
    this.historialesProyeccionesAnualesAdqServPublicForm.patchValue({ numeroInventarioInfraestructura: String(infraestructuraSeleccionada.numeroInventarioInfraestructura ?? '') });
    this.historialesProyeccionesAnualesAdqServPublicForm.get('numeroInventarioInfraestructura')?.markAsTouched();
    this.cerrarMicrolistadoInfraestructuras();
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.historialesProyeccionesAnualesAdqServPublicForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.historialesProyeccionesAnualesAdqServPublicForm.invalid || !this.infraestructuraSeleccionada) {
      this.historialesProyeccionesAnualesAdqServPublicForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.historialesProyeccionesAnualesAdqServPublicForm.getRawValue();
    const tipoServicioPublico = this.tiposServiciosPublicos.find(item => item.idTipoServicioPublico === Number(valoresFormulario.tipoServicioPublicoSeleccionado)) ?? this.historialProyeccionAnualAdqServPublicData?.tipoServicioPublicoDTO;
    const unidadMilitar = this.unidadesMilitares.find(item => item.idUnidadMilitar === Number(valoresFormulario.unidadMilitarSeleccionado)) ?? this.historialProyeccionAnualAdqServPublicData?.unidadMilitarDTO;

    const historialProyeccionAnualAdqServPublic: HistorialProyeccionesAnualesAdqServPublicI = {
      idHistorialProyeccionAnualAdqServPublic: valoresFormulario.idHistorialProyeccionAnualAdqServPublic ?? undefined,
      numRegHistorialProyeccionAnualAdqServPublic: aMayusculasDipli(valoresFormulario.numRegHistorialProyeccionAnualAdqServPublic),
      tipoServicioPublicoDTO: tipoServicioPublico as TiposServiciosPublicosI,
      valorTotalHistorialPagoAnualAdqServPublic: String(valoresFormulario.valorTotalHistorialPagoAnualAdqServPublic ?? '').trim(),
      fechaHMSHistorialPagoAnualAdqServPublic: fechaParaBackendDipli(valoresFormulario.fechaHMSHistorialPagoAnualAdqServPublic),
      telefonoHistorialPagoAnualAdqServPublic: aMayusculasDipli(valoresFormulario.telefonoHistorialPagoAnualAdqServPublic),
      movilHistorialPagoAnualAdqServPublic: aMayusculasDipli(valoresFormulario.movilHistorialPagoAnualAdqServPublic),
      unidadMilitarDTO: unidadMilitar as UnidadesMilitaresI,
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoFactHistPagAnAdqServPublic: this.historialProyeccionAnualAdqServPublicData?.nombreArchivoDocumentoAnexoFactHistPagAnAdqServPublic ?? null,
      infraestructuraDTO: this.infraestructuraSeleccionada as InfraestructurasI
    };
    this.guardar.emit(historialProyeccionAnualAdqServPublic);
  }

  confirmarEliminar(): void {
    const idHistorialProyeccionAnualAdqServPublic = this.historialesProyeccionesAnualesAdqServPublicForm.getRawValue().idHistorialProyeccionAnualAdqServPublic;
    if (idHistorialProyeccionAnualAdqServPublic) {
      this.eliminar.emit(Number(idHistorialProyeccionAnualAdqServPublic));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
