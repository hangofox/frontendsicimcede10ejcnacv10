import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { HistorialProyeccionesAnualesAdqServPublicI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/historial-proyecciones-anuales-adq-serv-public.interface';
import { TiposServiciosPublicosI } from '../../../../../interfaces/dipli/tipos-servicios-publicos/tipos-servicios-publicos.interface';
import { UnidadesMilitaresI } from '../../../../../interfaces/panel-control/unidades-militares/unidades-militares.interface';
import { HistorialProyeccionesAnualesAdqServPublicService } from '../../../../../services/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/historial-proyecciones-anuales-adq-serv-public.service';
import { TiposServiciosPublicosService } from '../../../../../services/dipli/tipos-servicios-publicos/tipos-servicios-publicos.service';
import { UnidadesMilitaresService } from '../../../../../services/panel-control/unidades-militares/unidades-militares.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelHistProyAnAdqServPublicComponent } from '../add-upd-del-hist-proy-an-adq-serv-public/add-upd-del-hist-proy-an-adq-serv-public.component';
import { VistaHistProyAnAdqServPublicComponent } from '../vista-hist-proy-an-adq-serv-public/vista-hist-proy-an-adq-serv-public.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PAGOS DE SERVICIOS PÚBLICOS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_SERV_PUBLIC). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-hist-proy-an-adq-serv-public',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelHistProyAnAdqServPublicComponent, VistaHistProyAnAdqServPublicComponent, SemaforoContadoresComponent],
  templateUrl: './listado-hist-proy-an-adq-serv-public.component.html',
  styleUrl: './listado-hist-proy-an-adq-serv-public.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoHistProyAnAdqServPublicComponent implements OnInit {

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  tiposServiciosPublicos: TiposServiciosPublicosI[] = [];
  unidadesMilitares: UnidadesMilitaresI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: HistorialProyeccionesAnualesAdqServPublicI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  historialesProyeccionesAnualesAdqServPublic: HistorialProyeccionesAnualesAdqServPublicI[] = [];
  totalRegistros = 0;

  historialesProyeccionesAnualesAdqServPublicForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  historialProyeccionAnualAdqServPublicSeleccionado: HistorialProyeccionesAnualesAdqServPublicI | null = null;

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
    private historialProyeccionesAnualesAdqServPublicService: HistorialProyeccionesAnualesAdqServPublicService,
    private tiposServiciosPublicosService: TiposServiciosPublicosService,
    private unidadesMilitaresService: UnidadesMilitaresService,
    private spinnerService: SpinnerService
  ) {
    this.historialesProyeccionesAnualesAdqServPublicForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarTiposServiciosPublicos();
    this.cargarUnidadesMilitares();
    this.accionListar();
  }

  //CARGA EL CATÁLOGO DE TIPOS DE SERVICIOS PÚBLICOS DESDE EL BACKEND:
  private cargarTiposServiciosPublicos(): void {
    this.tiposServiciosPublicosService.findAllTypesOfPublicServices(undefined, undefined, 'nombreTipoServicioPublico', 'ASC')
      .subscribe({
        next: (tiposServiciosPublicos) => {
          this.tiposServiciosPublicos = tiposServiciosPublicos;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR TIPOS DE SERVICIOS PÚBLICOS: ', err)
      });
  }

  //CARGA EL CATÁLOGO DE UNIDADES MILITARES DESDE EL BACKEND:
  private cargarUnidadesMilitares(): void {
    this.unidadesMilitaresService.findAllMilitaryUnits(undefined, undefined, 'siglaoAcronimoUnidadMilitar', 'ASC')
      .subscribe({
        next: (unidadesMilitares) => {
          this.unidadesMilitares = unidadesMilitares;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR UNIDADES MILITARES: ', err)
      });
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.historialesProyeccionesAnualesAdqServPublicForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.historialProyeccionesAnualesAdqServPublicService.findAllPublicServicesAnnualProcurementProjectionHistories(undefined, keyword, 'idHistorialProyeccionAnualAdqServPublic', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PAGOS DE SERVICIOS PÚBLICOS: ', err);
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
    this.historialesProyeccionesAnualesAdqServPublic = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.historialesProyeccionesAnualesAdqServPublicForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', historialProyeccionAnualAdqServPublic: HistorialProyeccionesAnualesAdqServPublicI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.historialProyeccionAnualAdqServPublicSeleccionado = historialProyeccionAnualAdqServPublic;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(historialProyeccionAnualAdqServPublic: HistorialProyeccionesAnualesAdqServPublicI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.historialProyeccionAnualAdqServPublicSeleccionado = historialProyeccionAnualAdqServPublic;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.historialProyeccionAnualAdqServPublicSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.historialProyeccionAnualAdqServPublicSeleccionado = null;
  }

  //RECIBE EL PAGO DE SERVICIO PÚBLICO NUEVO O MODIFICADO DESDE EL MODAL Y LO ENVÍA AL BACKEND (POST SI ES NUEVO, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarHistorialProyeccionAnualAdqServPublic(historialProyeccionAnualAdqServPublic: HistorialProyeccionesAnualesAdqServPublicI): void {
    const esModificacion = !!historialProyeccionAnualAdqServPublic.idHistorialProyeccionAnualAdqServPublic;
    const solicitud = esModificacion
      ? this.historialProyeccionesAnualesAdqServPublicService.updatePublicServicesAnnualProcurementProjectionHistory(historialProyeccionAnualAdqServPublic)
      : this.historialProyeccionesAnualesAdqServPublicService.addPublicServicesAnnualProcurementProjectionHistory(historialProyeccionAnualAdqServPublic);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar el pago de servicio público.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Pago de servicio público ' + (esModificacion ? 'modificado' : 'creado') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PAGO DE SERVICIO PÚBLICO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar el pago de servicio público.');
      }
    });
  }

  //RECIBE EL ID DEL PAGO DE SERVICIO PÚBLICO A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarHistorialProyeccionAnualAdqServPublic(idHistorialProyeccionAnualAdqServPublic: number): void {
    this.historialProyeccionesAnualesAdqServPublicService.deletePublicServicesAnnualProcurementProjectionHistory(idHistorialProyeccionAnualAdqServPublic).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar el pago de servicio público.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Pago de servicio público eliminado correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PAGO DE SERVICIO PÚBLICO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar el pago de servicio público.');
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
