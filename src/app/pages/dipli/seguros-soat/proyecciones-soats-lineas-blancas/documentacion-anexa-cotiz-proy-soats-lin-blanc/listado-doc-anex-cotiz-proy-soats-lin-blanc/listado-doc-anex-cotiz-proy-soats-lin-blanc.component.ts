import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DocumentacionAnexaCotizProySoatsLinBlancI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/documentacion-anexa-cotiz-proy-soats-lin-blanc/documentacion-anexa-cotiz-proy-soats-lin-blanc.interface';
import { ProyeccionesSoatsLineasBlancasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/proyecciones-soats-lineas-blancas.interface';
import { DocumentacionAnexaCotizProySoatsLinBlancService } from '../../../../../../services/dipli/seguros-soat/proyecciones-soats-lineas-blancas/documentacion-anexa-cotiz-proy-soats-lin-blanc/documentacion-anexa-cotiz-proy-soats-lin-blanc.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelDocAnexCotizProySoatLinBlancComponent } from '../add-upd-del-doc-anex-cotiz-proy-soat-lin-blanc/add-upd-del-doc-anex-cotiz-proy-soat-lin-blanc.component';
import { VistaDocAnexCotizProySoatLinBlancComponent } from '../vista-doc-anex-cotiz-proy-soat-lin-blanc/vista-doc-anex-cotiz-proy-soat-lin-blanc.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//DOCUMENTOS ANEXOS DE COTIZACIONES DE LA PROYECCIÓN DE SOAT (TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_SOATS_LIN_BLANC). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-doc-anex-cotiz-proy-soats-lin-blanc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelDocAnexCotizProySoatLinBlancComponent, VistaDocAnexCotizProySoatLinBlancComponent, SemaforoContadoresComponent],
  templateUrl: './listado-doc-anex-cotiz-proy-soats-lin-blanc.component.html',
  styleUrl: './listado-doc-anex-cotiz-proy-soats-lin-blanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoDocAnexCotizProySoatsLinBlancComponent implements OnInit, OnChanges {

  //PROYECCIÓN DE SOAT DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionSoatLineaBlanca!: ProyeccionesSoatsLineasBlancasI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN DE SOAT; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: DocumentacionAnexaCotizProySoatsLinBlancI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  documentacionAnexasCotizProySoatLinBlanc: DocumentacionAnexaCotizProySoatsLinBlancI[] = [];
  totalRegistros = 0;

  documentacionAnexasCotizProySoatLinBlancForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  documentacionAnexaCotizProySoatLinBlancSeleccionado: DocumentacionAnexaCotizProySoatsLinBlancI | null = null;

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
    private documentacionAnexaCotizProySoatsLinBlancService: DocumentacionAnexaCotizProySoatsLinBlancService,
    private spinnerService: SpinnerService
  ) {
    this.documentacionAnexasCotizProySoatLinBlancForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    //SIN CATÁLOGOS QUE CARGAR.
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proyeccionSoatLineaBlanca'] && this.proyeccionSoatLineaBlanca?.idProyeccionSoatLineaBlanca) {
      this.buscar();
    }
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y LA PROYECCIÓN DE SOAT (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.documentacionAnexasCotizProySoatLinBlancForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionSoatLineaBlanca = Number(this.proyeccionSoatLineaBlanca.idProyeccionSoatLineaBlanca);

    this.documentacionAnexaCotizProySoatsLinBlancService.findAllWhiteGoodsSoatProjectionQuotationDocuments(undefined, keyword, idProyeccionSoatLineaBlanca, 'idDocumentacionAnexaCotizProySoatLinBlanc', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN DE SOAT DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionSoatLineaBlancaDTO?.idProyeccionSoatLineaBlanca) === idProyeccionSoatLineaBlanca);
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
    this.documentacionAnexasCotizProySoatLinBlanc = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.documentacionAnexasCotizProySoatLinBlancForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', documentacionAnexaCotizProySoatLinBlanc: DocumentacionAnexaCotizProySoatsLinBlancI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.documentacionAnexaCotizProySoatLinBlancSeleccionado = documentacionAnexaCotizProySoatLinBlanc;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(documentacionAnexaCotizProySoatLinBlanc: DocumentacionAnexaCotizProySoatsLinBlancI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.documentacionAnexaCotizProySoatLinBlancSeleccionado = documentacionAnexaCotizProySoatLinBlanc;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.documentacionAnexaCotizProySoatLinBlancSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.documentacionAnexaCotizProySoatLinBlancSeleccionado = null;
  }

  //RECIBE EL DOCUMENTO ANEXO DE COTIZACIÓN NUEVO O MODIFICADO DESDE EL MODAL Y LO ENVÍA AL BACKEND (POST SI ES NUEVO, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarDocumentacionAnexaCotizProySoatLinBlanc(documentacionAnexaCotizProySoatLinBlanc: DocumentacionAnexaCotizProySoatsLinBlancI): void {
    const esModificacion = !!documentacionAnexaCotizProySoatLinBlanc.idDocumentacionAnexaCotizProySoatLinBlanc;
    const solicitud = esModificacion
      ? this.documentacionAnexaCotizProySoatsLinBlancService.updateWhiteGoodsSoatProjectionQuotationDocument(documentacionAnexaCotizProySoatLinBlanc)
      : this.documentacionAnexaCotizProySoatsLinBlancService.addWhiteGoodsSoatProjectionQuotationDocument(documentacionAnexaCotizProySoatLinBlanc);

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
  eliminarDocumentacionAnexaCotizProySoatLinBlanc(idDocumentacionAnexaCotizProySoatLinBlanc: number): void {
    this.documentacionAnexaCotizProySoatsLinBlancService.deleteWhiteGoodsSoatProjectionQuotationDocument(idDocumentacionAnexaCotizProySoatLinBlanc).subscribe({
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
