import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { HistorialProyeccionesAnualesMultasYSancionatoriasI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/historial-proyecciones-anuales-multas-y-sancionatorias.interface';
import { UnidadesMilitaresI } from '../../../../../interfaces/panel-control/unidades-militares/unidades-militares.interface';
import { aMayusculasDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE MULTAS Y SANCIONATORIAS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_MULTAS_Y_SANCIONATORIAS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-hist-proy-an-multa-y-sanc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-hist-proy-an-multa-y-sanc.component.html',
  styleUrl: './add-upd-del-hist-proy-an-multa-y-sanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelHistProyAnMultaYSancComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() historialProyeccionAnualMultaYSancionatoriaData: HistorialProyeccionesAnualesMultasYSancionatoriasI | null = null;
  @Input() unidadesMilitares: UnidadesMilitaresI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<HistorialProyeccionesAnualesMultasYSancionatoriasI>();
  @Output() eliminar = new EventEmitter<number>();

  historialesProyeccionesAnualesMultasYSancionatoriasForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['historialProyeccionAnualMultaYSancionatoriaData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.historialProyeccionAnualMultaYSancionatoriaData;
    this.historialesProyeccionesAnualesMultasYSancionatoriasForm = this.formBuilder.group({
      idHistorialProyeccionAnualMultaYSancionatoria: [registro?.idHistorialProyeccionAnualMultaYSancionatoria ?? null],
      numRegHistorialProyeccionAnualMultaYSancionatoria: [registro?.numRegHistorialProyeccionAnualMultaYSancionatoria ?? '', Validators.required],
      numeroAutoAmbientalHistProyAnMultYSanc: [registro?.numeroAutoAmbientalHistProyAnMultYSanc ?? '', Validators.required],
      denominacionAutoAmbientalHistProyAnMultYSanc: [registro?.denominacionAutoAmbientalHistProyAnMultYSanc ?? '', Validators.required],
      valorPresupuestalHistProyAnMultYSanc: [registro?.valorPresupuestalHistProyAnMultYSanc ?? '', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      unidadMilitarSeleccionado: [registro?.unidadMilitarDTO?.idUnidadMilitar ?? '', Validators.required],
      observacionesAutoAmbientalHistProyAnMultYSanc: [registro?.observacionesAutoAmbientalHistProyAnMultYSanc ?? '']
    });
    if (this.banderaCrudEliminar) {
      this.historialesProyeccionesAnualesMultasYSancionatoriasForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.historialesProyeccionesAnualesMultasYSancionatoriasForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.historialesProyeccionesAnualesMultasYSancionatoriasForm.invalid) {
      this.historialesProyeccionesAnualesMultasYSancionatoriasForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.historialesProyeccionesAnualesMultasYSancionatoriasForm.getRawValue();
    const unidadMilitar = this.unidadesMilitares.find(item => item.idUnidadMilitar === Number(valoresFormulario.unidadMilitarSeleccionado)) ?? this.historialProyeccionAnualMultaYSancionatoriaData?.unidadMilitarDTO;

    const historialProyeccionAnualMultaYSancionatoria: HistorialProyeccionesAnualesMultasYSancionatoriasI = {
      idHistorialProyeccionAnualMultaYSancionatoria: valoresFormulario.idHistorialProyeccionAnualMultaYSancionatoria ?? undefined,
      numRegHistorialProyeccionAnualMultaYSancionatoria: aMayusculasDipli(valoresFormulario.numRegHistorialProyeccionAnualMultaYSancionatoria),
      numeroAutoAmbientalHistProyAnMultYSanc: aMayusculasDipli(valoresFormulario.numeroAutoAmbientalHistProyAnMultYSanc),
      denominacionAutoAmbientalHistProyAnMultYSanc: aMayusculasDipli(valoresFormulario.denominacionAutoAmbientalHistProyAnMultYSanc),
      valorPresupuestalHistProyAnMultYSanc: String(valoresFormulario.valorPresupuestalHistProyAnMultYSanc ?? '').trim(),
      unidadMilitarDTO: unidadMilitar as UnidadesMilitaresI,
      observacionesAutoAmbientalHistProyAnMultYSanc: aMayusculasDipli(valoresFormulario.observacionesAutoAmbientalHistProyAnMultYSanc),
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoHistProyAnMultYSanc: this.historialProyeccionAnualMultaYSancionatoriaData?.nombreArchivoDocumentoAnexoHistProyAnMultYSanc ?? null
    };
    this.guardar.emit(historialProyeccionAnualMultaYSancionatoria);
  }

  confirmarEliminar(): void {
    const idHistorialProyeccionAnualMultaYSancionatoria = this.historialesProyeccionesAnualesMultasYSancionatoriasForm.getRawValue().idHistorialProyeccionAnualMultaYSancionatoria;
    if (idHistorialProyeccionAnualMultaYSancionatoria) {
      this.eliminar.emit(Number(idHistorialProyeccionAnualMultaYSancionatoria));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
