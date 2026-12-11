import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { HistorialProyeccionesAnualesAdqPapeleriasI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/historial-proyecciones-anuales-adq-papelerias.interface';
import { UnidadesMilitaresI } from '../../../../../interfaces/panel-control/unidades-militares/unidades-militares.interface';
import { HistorialProyeccionesAnualesAdqPapeleriasService } from '../../../../../services/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/historial-proyecciones-anuales-adq-papelerias.service';
import { UnidadesMilitaresService } from '../../../../../services/panel-control/unidades-militares/unidades-militares.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelHistProyAnAdqPapeleriaComponent } from '../add-upd-del-hist-proy-an-adq-papeleria/add-upd-del-hist-proy-an-adq-papeleria.component';
import { VistaHistProyAnAdqPapeleriaComponent } from '../vista-hist-proy-an-adq-papeleria/vista-hist-proy-an-adq-papeleria.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PROYECCIONES DE ADQUISICIONES DE PAPELERÍAS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_PAPELERIAS). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-hist-proy-an-adq-papelerias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelHistProyAnAdqPapeleriaComponent, VistaHistProyAnAdqPapeleriaComponent, SemaforoContadoresComponent],
  templateUrl: './listado-hist-proy-an-adq-papelerias.component.html',
  styleUrl: './listado-hist-proy-an-adq-papelerias.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoHistProyAnAdqPapeleriasComponent implements OnInit {

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  unidadesMilitares: UnidadesMilitaresI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: HistorialProyeccionesAnualesAdqPapeleriasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  historialesProyeccionesAnualesAdqPapelerias: HistorialProyeccionesAnualesAdqPapeleriasI[] = [];
  totalRegistros = 0;

  historialesProyeccionesAnualesAdqPapeleriasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  historialProyeccionAnualAdqPapeleriaSeleccionado: HistorialProyeccionesAnualesAdqPapeleriasI | null = null;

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
    private historialProyeccionesAnualesAdqPapeleriasService: HistorialProyeccionesAnualesAdqPapeleriasService,
    private unidadesMilitaresService: UnidadesMilitaresService,
    private spinnerService: SpinnerService
  ) {
    this.historialesProyeccionesAnualesAdqPapeleriasForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarUnidadesMilitares();
    this.accionListar();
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
    const palabraClave = (this.historialesProyeccionesAnualesAdqPapeleriasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.historialProyeccionesAnualesAdqPapeleriasService.findAllStationeryAnnualProcurementProjectionHistories(undefined, keyword, 'idHistorialProyeccionAnualAdqPapeleria', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE ADQUISICIONES DE PAPELERÍAS: ', err);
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
    this.historialesProyeccionesAnualesAdqPapelerias = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.historialesProyeccionesAnualesAdqPapeleriasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', historialProyeccionAnualAdqPapeleria: HistorialProyeccionesAnualesAdqPapeleriasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.historialProyeccionAnualAdqPapeleriaSeleccionado = historialProyeccionAnualAdqPapeleria;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(historialProyeccionAnualAdqPapeleria: HistorialProyeccionesAnualesAdqPapeleriasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.historialProyeccionAnualAdqPapeleriaSeleccionado = historialProyeccionAnualAdqPapeleria;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.historialProyeccionAnualAdqPapeleriaSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.historialProyeccionAnualAdqPapeleriaSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE ADQUISICIÓN DE PAPELERÍA NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarHistorialProyeccionAnualAdqPapeleria(historialProyeccionAnualAdqPapeleria: HistorialProyeccionesAnualesAdqPapeleriasI): void {
    const esModificacion = !!historialProyeccionAnualAdqPapeleria.idHistorialProyeccionAnualAdqPapeleria;
    const solicitud = esModificacion
      ? this.historialProyeccionesAnualesAdqPapeleriasService.updateStationeryAnnualProcurementProjectionHistory(historialProyeccionAnualAdqPapeleria)
      : this.historialProyeccionesAnualesAdqPapeleriasService.addStationeryAnnualProcurementProjectionHistory(historialProyeccionAnualAdqPapeleria);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de adquisición de papelería.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de adquisición de papelería ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE ADQUISICIÓN DE PAPELERÍA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de adquisición de papelería.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE ADQUISICIÓN DE PAPELERÍA A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarHistorialProyeccionAnualAdqPapeleria(idHistorialProyeccionAnualAdqPapeleria: number): void {
    this.historialProyeccionesAnualesAdqPapeleriasService.deleteStationeryAnnualProcurementProjectionHistory(idHistorialProyeccionAnualAdqPapeleria).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de adquisición de papelería.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de adquisición de papelería eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE ADQUISICIÓN DE PAPELERÍA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de adquisición de papelería.');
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
