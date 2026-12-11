import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { HistorialProyeccionesAnualesAdqPapeleriasI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/historial-proyecciones-anuales-adq-papelerias.interface';
import { UnidadesMilitaresI } from '../../../../../interfaces/panel-control/unidades-militares/unidades-militares.interface';
import { aMayusculasDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE ADQUISICIONES DE PAPELERÍAS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_PAPELERIAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-hist-proy-an-adq-papeleria',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-hist-proy-an-adq-papeleria.component.html',
  styleUrl: './add-upd-del-hist-proy-an-adq-papeleria.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelHistProyAnAdqPapeleriaComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() historialProyeccionAnualAdqPapeleriaData: HistorialProyeccionesAnualesAdqPapeleriasI | null = null;
  @Input() unidadesMilitares: UnidadesMilitaresI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<HistorialProyeccionesAnualesAdqPapeleriasI>();
  @Output() eliminar = new EventEmitter<number>();

  historialesProyeccionesAnualesAdqPapeleriasForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['historialProyeccionAnualAdqPapeleriaData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.historialProyeccionAnualAdqPapeleriaData;
    this.historialesProyeccionesAnualesAdqPapeleriasForm = this.formBuilder.group({
      idHistorialProyeccionAnualAdqPapeleria: [registro?.idHistorialProyeccionAnualAdqPapeleria ?? null],
      numRegHistorialProyeccionAnualAdqPapeleria: [registro?.numRegHistorialProyeccionAnualAdqPapeleria ?? '', Validators.required],
      numeroRubroPresupuestalHistProyAnAdqPap: [registro?.numeroRubroPresupuestalHistProyAnAdqPap ?? '', Validators.required],
      valorContratoHistorialProyeccionAnualAdqPapeleria: [registro?.valorContratoHistorialProyeccionAnualAdqPapeleria ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      unidadMilitarSeleccionado: [registro?.unidadMilitarDTO?.idUnidadMilitar ?? '', Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.historialesProyeccionesAnualesAdqPapeleriasForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.historialesProyeccionesAnualesAdqPapeleriasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.historialesProyeccionesAnualesAdqPapeleriasForm.invalid) {
      this.historialesProyeccionesAnualesAdqPapeleriasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.historialesProyeccionesAnualesAdqPapeleriasForm.getRawValue();
    const unidadMilitar = this.unidadesMilitares.find(item => item.idUnidadMilitar === Number(valoresFormulario.unidadMilitarSeleccionado)) ?? this.historialProyeccionAnualAdqPapeleriaData?.unidadMilitarDTO;

    const historialProyeccionAnualAdqPapeleria: HistorialProyeccionesAnualesAdqPapeleriasI = {
      idHistorialProyeccionAnualAdqPapeleria: valoresFormulario.idHistorialProyeccionAnualAdqPapeleria ?? undefined,
      numRegHistorialProyeccionAnualAdqPapeleria: aMayusculasDipli(valoresFormulario.numRegHistorialProyeccionAnualAdqPapeleria),
      numeroRubroPresupuestalHistProyAnAdqPap: aMayusculasDipli(valoresFormulario.numeroRubroPresupuestalHistProyAnAdqPap),
      valorContratoHistorialProyeccionAnualAdqPapeleria: String(valoresFormulario.valorContratoHistorialProyeccionAnualAdqPapeleria ?? '').trim(),
      unidadMilitarDTO: unidadMilitar as UnidadesMilitaresI,
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoContratHistProyAnAdqPap: this.historialProyeccionAnualAdqPapeleriaData?.nombreArchivoDocumentoAnexoContratHistProyAnAdqPap ?? null,
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoCotizHistProyAnAdqPap: this.historialProyeccionAnualAdqPapeleriaData?.nombreArchivoDocumentoAnexoCotizHistProyAnAdqPap ?? null,
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoPlNecHistProyAnAdqPap: this.historialProyeccionAnualAdqPapeleriaData?.nombreArchivoDocumentoAnexoPlNecHistProyAnAdqPap ?? null
    };
    this.guardar.emit(historialProyeccionAnualAdqPapeleria);
  }

  confirmarEliminar(): void {
    const idHistorialProyeccionAnualAdqPapeleria = this.historialesProyeccionesAnualesAdqPapeleriasForm.getRawValue().idHistorialProyeccionAnualAdqPapeleria;
    if (idHistorialProyeccionAnualAdqPapeleria) {
      this.eliminar.emit(Number(idHistorialProyeccionAnualAdqPapeleria));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
