import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { DocumentacionAnexaCotizProyPlAnAdqCdosIngI } from '../../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing.interface';
import { ProyeccionesPlanesAnualesAdqCdosIngI } from '../../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.interface';
import { aMayusculasDipli } from '../../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR DOCUMENTOS ANEXOS DE COTIZACIONES (TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_PL_AN_ADQ_CDOS_ING). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-doc-anex-cotiz-proy-pl-an-adq-cdo-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component.html',
  styleUrl: './add-upd-del-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelDocAnexCotizProyPlAnAdqCdoIngComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() documentacionAnexaCotizProyPlAnAdqCdoIngData: DocumentacionAnexaCotizProyPlAnAdqCdosIngI | null = null;
  //EL DOCUMENTO ANEXO DE COTIZACIÓN SIEMPRE QUEDA ASOCIADO A LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionPlanAnualAdqCdoIng!: ProyeccionesPlanesAnualesAdqCdosIngI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<DocumentacionAnexaCotizProyPlAnAdqCdosIngI>();
  @Output() eliminar = new EventEmitter<number>();

  documentacionAnexasCotizProyPlAnAdqCdoIngForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['documentacionAnexaCotizProyPlAnAdqCdoIngData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.documentacionAnexaCotizProyPlAnAdqCdoIngData;
    this.documentacionAnexasCotizProyPlAnAdqCdoIngForm = this.formBuilder.group({
      idDocumentacionAnexaCotizProyPlAnAdqCdoIng: [registro?.idDocumentacionAnexaCotizProyPlAnAdqCdoIng ?? null],
      nombreDocumentoAnexoCotizProyPlAnAdqCdoIng: [registro?.nombreDocumentoAnexoCotizProyPlAnAdqCdoIng ?? '', Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.invalid) {
      this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.getRawValue();

    const documentacionAnexaCotizProyPlAnAdqCdoIng: DocumentacionAnexaCotizProyPlAnAdqCdosIngI = {
      idDocumentacionAnexaCotizProyPlAnAdqCdoIng: valoresFormulario.idDocumentacionAnexaCotizProyPlAnAdqCdoIng ?? undefined,
      nombreDocumentoAnexoCotizProyPlAnAdqCdoIng: aMayusculasDipli(valoresFormulario.nombreDocumentoAnexoCotizProyPlAnAdqCdoIng),
      //EL ARCHIVO NO SE CARGA DESDE ESTE FORMULARIO (AÚN NO HAY CARPETA PARA ÉL EN LOS PARÁMETROS DEL SISTEMA); SE CONSERVA EL QUE YA TENÍA:
      nombreArchivoDocumentoAnexoCotizProyPlAnAdqCdoIng: this.documentacionAnexaCotizProyPlAnAdqCdoIngData?.nombreArchivoDocumentoAnexoCotizProyPlAnAdqCdoIng ?? null,
      proyeccionPlanAnualAdqCdoIngDTO: this.proyeccionPlanAnualAdqCdoIng
    };
    this.guardar.emit(documentacionAnexaCotizProyPlAnAdqCdoIng);
  }

  confirmarEliminar(): void {
    const idDocumentacionAnexaCotizProyPlAnAdqCdoIng = this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.getRawValue().idDocumentacionAnexaCotizProyPlAnAdqCdoIng;
    if (idDocumentacionAnexaCotizProyPlAnAdqCdoIng) {
      this.eliminar.emit(Number(idDocumentacionAnexaCotizProyPlAnAdqCdoIng));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
