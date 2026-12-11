import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqCdosIngI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { DestinacionesMantenimientosCdosIngI } from '../../../../../../interfaces/dipli/destinaciones-mantenimientos-cdos-ing/destinaciones-mantenimientos-cdos-ing.interface';
import { ProyeccionesPlanesAnualesAdqCdosIngService } from '../../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.service';
import { DestinacionesMantenimientosCdosIngService } from '../../../../../../services/dipli/destinaciones-mantenimientos-cdos-ing/destinaciones-mantenimientos-cdos-ing.service';
import { DocumentacionAnexaCotizProyPlAnAdqCdosIngService } from '../../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelProyPlAnAdqCdoIngComponent } from '../add-upd-del-proy-pl-an-adq-cdo-ing/add-upd-del-proy-pl-an-adq-cdo-ing.component';
import { VistaProyPlAnAdqCdoIngComponent } from '../vista-proy-pl-an-adq-cdo-ing/vista-proy-pl-an-adq-cdo-ing.component';
import { ListadoDocAnexCotizProyPlAnAdqCdosIngComponent } from '../documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/listado-doc-anex-cotiz-proy-pl-an-adq-cdos-ing/listado-doc-anex-cotiz-proy-pl-an-adq-cdos-ing.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS DE LA PROYECCIÓN GENERAL (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_CDOS_ING). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-proy-pl-an-adq-cdos-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProyPlAnAdqCdoIngComponent, VistaProyPlAnAdqCdoIngComponent, SemaforoContadoresComponent, ListadoDocAnexCotizProyPlAnAdqCdosIngComponent],
  templateUrl: './listado-proy-pl-an-adq-cdos-ing.component.html',
  styleUrl: './listado-proy-pl-an-adq-cdos-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProyPlAnAdqCdosIngComponent implements OnInit, OnChanges {

  //PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  destinacionesMantenimientosCdosIng: DestinacionesMantenimientosCdosIngI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN GENERAL; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesPlanesAnualesAdqCdosIngI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesPlanesAnualesAdqCdosIng: ProyeccionesPlanesAnualesAdqCdosIngI[] = [];
  totalRegistros = 0;

  //CANTIDAD DE DOCUMENTOS ANEXOS DE COTIZACIONES DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadDocAnexCotizProyPlAnAdqCdosIngPorRegistro: Map<number, number> | null = null;

  proyeccionesPlanesAnualesAdqCdosIngForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalDocAnexCotizProyPlAnAdqCdosIngVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionPlanAnualAdqCdoIngSeleccionado: ProyeccionesPlanesAnualesAdqCdosIngI | null = null;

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
    private proyeccionesPlanesAnualesAdqCdosIngService: ProyeccionesPlanesAnualesAdqCdosIngService,
    private destinacionesMantenimientosCdosIngService: DestinacionesMantenimientosCdosIngService,
    private documentacionAnexaCotizProyPlAnAdqCdosIngService: DocumentacionAnexaCotizProyPlAnAdqCdosIngService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesPlanesAnualesAdqCdosIngForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarDestinacionesMantenimientosCdosIng();
    this.cargarCantidadDocAnexCotizProyPlAnAdqCdosIng();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proyeccionPlanAnualAdqGeneral'] && this.proyeccionPlanAnualAdqGeneral?.idProyeccionPlanAnualAdqGeneral) {
      this.buscar();
    }
  }

  //CARGA EL CATÁLOGO DE DESTINACIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS DESDE EL BACKEND:
  private cargarDestinacionesMantenimientosCdosIng(): void {
    this.destinacionesMantenimientosCdosIngService.findAllEngineerCommandMaintenanceDestinations(undefined, undefined, 'nombreDestinacionMantenimientoCdoIng', 'ASC')
      .subscribe({
        next: (destinacionesMantenimientosCdosIng) => {
          this.destinacionesMantenimientosCdosIng = destinacionesMantenimientosCdosIng;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR DESTINACIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS: ', err)
      });
  }

  //CARGA DOCUMENTOS ANEXOS DE COTIZACIONES Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadDocAnexCotizProyPlAnAdqCdosIng(): void {
    this.cantidadDocAnexCotizProyPlAnAdqCdosIngPorRegistro = null;
    this.documentacionAnexaCotizProyPlAnAdqCdosIngService.findAllEngineerCommandProjectionQuotationDocuments().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionPlanAnualAdqCdoIng = registro.proyeccionPlanAnualAdqCdoIngDTO?.idProyeccionPlanAnualAdqCdoIng;
          if (idProyeccionPlanAnualAdqCdoIng !== undefined) cantidades.set(idProyeccionPlanAnualAdqCdoIng, (cantidades.get(idProyeccionPlanAnualAdqCdoIng) ?? 0) + 1);
        });
        this.cantidadDocAnexCotizProyPlAnAdqCdosIngPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR DOCUMENTOS ANEXOS DE COTIZACIONES: ', err)
    });
  }

  //CANTIDAD DE DOCUMENTOS ANEXOS DE COTIZACIONES DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadDocAnexCotizProyPlAnAdqCdosIng(proyeccionPlanAnualAdqCdoIng: ProyeccionesPlanesAnualesAdqCdosIngI): number | null {
    if (!this.cantidadDocAnexCotizProyPlAnAdqCdosIngPorRegistro) return null;
    return this.cantidadDocAnexCotizProyPlAnAdqCdosIngPorRegistro.get(proyeccionPlanAnualAdqCdoIng.idProyeccionPlanAnualAdqCdoIng ?? -1) ?? 0;
  }

  //ABRE DOCUMENTOS ANEXOS DE COTIZACIONES DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalDocAnexCotizProyPlAnAdqCdosIng(proyeccionPlanAnualAdqCdoIng: ProyeccionesPlanesAnualesAdqCdosIngI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqCdoIngSeleccionado = proyeccionPlanAnualAdqCdoIng;
      this.modalDocAnexCotizProyPlAnAdqCdosIngVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalDocAnexCotizProyPlAnAdqCdosIng(): void {
    this.modalDocAnexCotizProyPlAnAdqCdosIngVisible = false;
    this.proyeccionPlanAnualAdqCdoIngSeleccionado = null;
    this.cargarCantidadDocAnexCotizProyPlAnAdqCdosIng();
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y LA PROYECCIÓN GENERAL (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.proyeccionesPlanesAnualesAdqCdosIngForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionPlanAnualAdqGeneral = Number(this.proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral);

    this.proyeccionesPlanesAnualesAdqCdosIngService.findAllEngineerCommandAnnualProcurementPlanProjections(undefined, keyword, idProyeccionPlanAnualAdqGeneral, 'idProyeccionPlanAnualAdqCdoIng', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral) === idProyeccionPlanAnualAdqGeneral);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS: ', err);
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
    this.proyeccionesPlanesAnualesAdqCdosIng = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesPlanesAnualesAdqCdosIngForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionPlanAnualAdqCdoIng: ProyeccionesPlanesAnualesAdqCdosIngI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionPlanAnualAdqCdoIngSeleccionado = proyeccionPlanAnualAdqCdoIng;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionPlanAnualAdqCdoIng: ProyeccionesPlanesAnualesAdqCdosIngI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqCdoIngSeleccionado = proyeccionPlanAnualAdqCdoIng;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionPlanAnualAdqCdoIngSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionPlanAnualAdqCdoIngSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionPlanAnualAdqCdoIng(proyeccionPlanAnualAdqCdoIng: ProyeccionesPlanesAnualesAdqCdosIngI): void {
    const esModificacion = !!proyeccionPlanAnualAdqCdoIng.idProyeccionPlanAnualAdqCdoIng;
    const solicitud = esModificacion
      ? this.proyeccionesPlanesAnualesAdqCdosIngService.updateEngineerCommandAnnualProcurementPlanProjection(proyeccionPlanAnualAdqCdoIng)
      : this.proyeccionesPlanesAnualesAdqCdosIngService.addEngineerCommandAnnualProcurementPlanProjection(proyeccionPlanAnualAdqCdoIng);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de mantenimiento de comando de ingenieros.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de mantenimiento de comando de ingenieros ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de mantenimiento de comando de ingenieros.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionPlanAnualAdqCdoIng(idProyeccionPlanAnualAdqCdoIng: number): void {
    this.proyeccionesPlanesAnualesAdqCdosIngService.deleteEngineerCommandAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqCdoIng).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de mantenimiento de comando de ingenieros.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de mantenimiento de comando de ingenieros eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE MANTENIMIENTO DE COMANDO DE INGENIEROS: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de mantenimiento de comando de ingenieros.');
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
