import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DocumentacionAnexaCotizProyPlAnAdqCdosIngI } from '../../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing.interface';
import { ProyeccionesPlanesAnualesAdqCdosIngI } from '../../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.interface';
import { DocumentacionAnexaCotizProyPlAnAdqCdosIngService } from '../../../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing.service';
import { SpinnerService } from '../../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../../dipli.constantes';

import { AddUpdDelDocAnexCotizProyPlAnAdqCdoIngComponent } from '../add-upd-del-doc-anex-cotiz-proy-pl-an-adq-cdo-ing/add-upd-del-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component';
import { VistaDocAnexCotizProyPlAnAdqCdoIngComponent } from '../vista-doc-anex-cotiz-proy-pl-an-adq-cdo-ing/vista-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component';
import { SemaforoContadoresComponent } from '../../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//DOCUMENTOS ANEXOS DE COTIZACIONES DE LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS (TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_PL_AN_ADQ_CDOS_ING). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-doc-anex-cotiz-proy-pl-an-adq-cdos-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelDocAnexCotizProyPlAnAdqCdoIngComponent, VistaDocAnexCotizProyPlAnAdqCdoIngComponent, SemaforoContadoresComponent],
  templateUrl: './listado-doc-anex-cotiz-proy-pl-an-adq-cdos-ing.component.html',
  styleUrl: './listado-doc-anex-cotiz-proy-pl-an-adq-cdos-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoDocAnexCotizProyPlAnAdqCdosIngComponent implements OnInit, OnChanges {

  //PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionPlanAnualAdqCdoIng!: ProyeccionesPlanesAnualesAdqCdosIngI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: DocumentacionAnexaCotizProyPlAnAdqCdosIngI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  documentacionAnexasCotizProyPlAnAdqCdoIng: DocumentacionAnexaCotizProyPlAnAdqCdosIngI[] = [];
  totalRegistros = 0;

  documentacionAnexasCotizProyPlAnAdqCdoIngForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  documentacionAnexaCotizProyPlAnAdqCdoIngSeleccionado: DocumentacionAnexaCotizProyPlAnAdqCdosIngI | null = null;

  //FORMATOS DE VALORES Y FECHAS (dipli.constantes.ts):
  readonly formatearValor = formatearValorDipli;
  readonly formatearFecha = formatearFechaDipli;

  //TOAST LOCAL:
  toastMensaje = '';
  toastTipo: 'exito' | 'error' = 'exito';
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private changeDetectorRef: ChangeDetectorRef,
    private documentacionAnexaCotizProyPlAnAdqCdosIngService: DocumentacionAnexaCotizProyPlAnAdqCdosIngService,
    private spinnerService: SpinnerService
  ) {
    this.documentacionAnexasCotizProyPlAnAdqCdoIngForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    //SIN CATÁLOGOS QUE CARGAR.
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proyeccionPlanAnualAdqCdoIng'] && this.proyeccionPlanAnualAdqCdoIng?.idProyeccionPlanAnualAdqCdoIng) {
      this.buscar();
    }
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionPlanAnualAdqCdoIng = Number(this.proyeccionPlanAnualAdqCdoIng.idProyeccionPlanAnualAdqCdoIng);

    this.documentacionAnexaCotizProyPlAnAdqCdosIngService.findAllEngineerCommandProjectionQuotationDocuments(undefined, keyword, idProyeccionPlanAnualAdqCdoIng, 'idDocumentacionAnexaCotizProyPlAnAdqCdoIng', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionPlanAnualAdqCdoIngDTO?.idProyeccionPlanAnualAdqCdoIng) === idProyeccionPlanAnualAdqCdoIng);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR DOCUMENTOS ANEXOS DE COTIZACIONES: ', err);
          this.registrosFiltrados = [];
          this.recortarPagina();
        }
      });
  }

  //RECALCULA EL TOTAL Y RECORTA LA PÁGINA ACTUAL:
  private recortarPagina(): void {
    this.totalRegistros = this.registrosFiltrados.length;
    const ultimaPagina = Math.max(0, Math.ceil(this.totalRegistros / this.tandaNumeroRegistrosporPagina) - 1);
    this.paginaActual = Math.min(this.paginaActual, ultimaPagina);
    const inicio = this.paginaActual * this.tandaNumeroRegistrosporPagina;
    this.documentacionAnexasCotizProyPlAnAdqCdoIng = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
    this.changeDetectorRef.markForCheck();
  }

  calcularTotalPaginas(): number {
    const total = Math.ceil(this.totalRegistros / this.tandaNumeroRegistrosporPagina);
    return total > 0 ? total : 1;
  }

  cambiarPagina(pagina: number): void {
    this.paginaActual = pagina;
    this.recortarPagina();
  }

  seleccionarTandaNumeroRegistrosporPagina(): void {
    this.tandaNumeroRegistrosporPagina = Number(this.documentacionAnexasCotizProyPlAnAdqCdoIngForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', documentacionAnexaCotizProyPlAnAdqCdoIng: DocumentacionAnexaCotizProyPlAnAdqCdosIngI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.documentacionAnexaCotizProyPlAnAdqCdoIngSeleccionado = documentacionAnexaCotizProyPlAnAdqCdoIng;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(documentacionAnexaCotizProyPlAnAdqCdoIng: DocumentacionAnexaCotizProyPlAnAdqCdosIngI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.documentacionAnexaCotizProyPlAnAdqCdoIngSeleccionado = documentacionAnexaCotizProyPlAnAdqCdoIng;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.documentacionAnexaCotizProyPlAnAdqCdoIngSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.documentacionAnexaCotizProyPlAnAdqCdoIngSeleccionado = null;
  }

  //RECIBE EL DOCUMENTO ANEXO DE COTIZACIÓN NUEVO O MODIFICADO DESDE EL MODAL Y LO ENVÍA AL BACKEND (POST SI ES NUEVO, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarDocumentacionAnexaCotizProyPlAnAdqCdoIng(documentacionAnexaCotizProyPlAnAdqCdoIng: DocumentacionAnexaCotizProyPlAnAdqCdosIngI): void {
    const esModificacion = !!documentacionAnexaCotizProyPlAnAdqCdoIng.idDocumentacionAnexaCotizProyPlAnAdqCdoIng;
    const solicitud = esModificacion
      ? this.documentacionAnexaCotizProyPlAnAdqCdosIngService.updateEngineerCommandProjectionQuotationDocument(documentacionAnexaCotizProyPlAnAdqCdoIng)
      : this.documentacionAnexaCotizProyPlAnAdqCdosIngService.addEngineerCommandProjectionQuotationDocument(documentacionAnexaCotizProyPlAnAdqCdoIng);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar el documento anexo de cotización.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Documento anexo de cotización ' + (esModificacion ? 'modificado' : 'creado') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR DOCUMENTO ANEXO DE COTIZACIÓN: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar el documento anexo de cotización.');
      }
    });
  }

  //RECIBE EL ID DEL DOCUMENTO ANEXO DE COTIZACIÓN A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarDocumentacionAnexaCotizProyPlAnAdqCdoIng(idDocumentacionAnexaCotizProyPlAnAdqCdoIng: number): void {
    this.documentacionAnexaCotizProyPlAnAdqCdosIngService.deleteEngineerCommandProjectionQuotationDocument(idDocumentacionAnexaCotizProyPlAnAdqCdoIng).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar el documento anexo de cotización.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Documento anexo de cotización eliminado correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR DOCUMENTO ANEXO DE COTIZACIÓN: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar el documento anexo de cotización.');
      }
    });
  }

  private mostrarToast(tipo: 'exito' | 'error', mensaje: string): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTipo = tipo;
    this.toastMensaje = mensaje;
    this.changeDetectorRef.markForCheck();
    this.toastTimer = setTimeout(() => {
      this.toastMensaje = '';
      this.changeDetectorRef.markForCheck();
    }, 4000);
  }
}
