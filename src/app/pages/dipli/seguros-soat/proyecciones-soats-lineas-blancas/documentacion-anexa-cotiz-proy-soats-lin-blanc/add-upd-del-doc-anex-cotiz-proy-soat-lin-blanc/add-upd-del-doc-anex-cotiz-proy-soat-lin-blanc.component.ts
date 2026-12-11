import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { DocumentacionAnexaCotizProySoatsLinBlancI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/documentacion-anexa-cotiz-proy-soats-lin-blanc/documentacion-anexa-cotiz-proy-soats-lin-blanc.interface';
import { ProyeccionesSoatsLineasBlancasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/proyecciones-soats-lineas-blancas.interface';
import { aMayusculasDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR DOCUMENTOS ANEXOS DE COTIZACIONES (TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_SOATS_LIN_BLANC). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-doc-anex-cotiz-proy-soat-lin-blanc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-doc-anex-cotiz-proy-soat-lin-blanc.component.html',
  styleUrl: './add-upd-del-doc-anex-cotiz-proy-soat-lin-blanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelDocAnexCotizProySoatLinBlancComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() documentacionAnexaCotizProySoatLinBlancData: DocumentacionAnexaCotizProySoatsLinBlancI | null = null;
  //EL DOCUMENTO ANEXO DE COTIZACIÓN SIEMPRE QUEDA ASOCIADO A LA PROYECCIÓN DE SOAT DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionSoatLineaBlanca!: ProyeccionesSoatsLineasBlancasI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<DocumentacionAnexaCotizProySoatsLinBlancI>();
  @Output() eliminar = new EventEmitter<number>();

  documentacionAnexasCotizProySoatLinBlancForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['documentacionAnexaCotizProySoatLinBlancData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.documentacionAnexaCotizProySoatLinBlancData;
    this.documentacionAnexasCotizProySoatLinBlancForm = this.formBuilder.group({
      idDocumentacionAnexaCotizProySoatLinBlanc: [registro?.idDocumentacionAnexaCotizProySoatLinBlanc ?? null],
      nombreDocumentoAnexoCotizProySoatLinBlanc: [registro?.nombreDocumentoAnexoCotizProySoatLinBlanc ?? '', Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.documentacionAnexasCotizProySoatLinBlancForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.documentacionAnexasCotizProySoatLinBlancForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.documentacionAnexasCotizProySoatLinBlancForm.invalid) {
      this.documentacionAnexasCotizProySoatLinBlancForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.documentacionAnexasCotizProySoatLinBlancForm.getRawValue();

    const documentacionAnexaCotizProySoatLinBlanc: DocumentacionAnexaCotizProySoatsLinBlancI = {
      idDocumentacionAnexaCotizProySoatLinBlanc: valoresFormulario.idDocumentacionAnexaCotizProySoatLinBlanc ?? undefined,
      nombreDocumentoAnexoCotizProySoatLinBlanc: aMayusculasDipli(valoresFormulario.nombreDocumentoAnexoCotizProySoatLinBlanc),
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoCotizProySoatLinBlanc: this.documentacionAnexaCotizProySoatLinBlancData?.nombreArchivoDocumentoAnexoCotizProySoatLinBlanc ?? null,
      proyeccionSoatLineaBlancaDTO: this.proyeccionSoatLineaBlanca
    };
    this.guardar.emit(documentacionAnexaCotizProySoatLinBlanc);
  }

  confirmarEliminar(): void {
    const idDocumentacionAnexaCotizProySoatLinBlanc = this.documentacionAnexasCotizProySoatLinBlancForm.getRawValue().idDocumentacionAnexaCotizProySoatLinBlanc;
    if (idDocumentacionAnexaCotizProySoatLinBlanc) {
      this.eliminar.emit(Number(idDocumentacionAnexaCotizProySoatLinBlanc));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
