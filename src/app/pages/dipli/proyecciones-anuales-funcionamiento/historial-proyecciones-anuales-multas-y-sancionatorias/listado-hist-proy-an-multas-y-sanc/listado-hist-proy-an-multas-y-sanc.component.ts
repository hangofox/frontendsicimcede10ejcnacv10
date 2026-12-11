import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { HistorialProyeccionesAnualesMultasYSancionatoriasI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/historial-proyecciones-anuales-multas-y-sancionatorias.interface';
import { UnidadesMilitaresI } from '../../../../../interfaces/panel-control/unidades-militares/unidades-militares.interface';
import { HistorialProyeccionesAnualesMultasYSancionatoriasService } from '../../../../../services/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/historial-proyecciones-anuales-multas-y-sancionatorias.service';
import { UnidadesMilitaresService } from '../../../../../services/panel-control/unidades-militares/unidades-militares.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelHistProyAnMultaYSancComponent } from '../add-upd-del-hist-proy-an-multa-y-sanc/add-upd-del-hist-proy-an-multa-y-sanc.component';
import { VistaHistProyAnMultaYSancComponent } from '../vista-hist-proy-an-multa-y-sanc/vista-hist-proy-an-multa-y-sanc.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PROYECCIONES DE MULTAS Y SANCIONATORIAS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_MULTAS_Y_SANCIONATORIAS). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-hist-proy-an-multas-y-sanc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelHistProyAnMultaYSancComponent, VistaHistProyAnMultaYSancComponent, SemaforoContadoresComponent],
  templateUrl: './listado-hist-proy-an-multas-y-sanc.component.html',
  styleUrl: './listado-hist-proy-an-multas-y-sanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoHistProyAnMultasYSancComponent implements OnInit {

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  unidadesMilitares: UnidadesMilitaresI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: HistorialProyeccionesAnualesMultasYSancionatoriasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  historialesProyeccionesAnualesMultasYSancionatorias: HistorialProyeccionesAnualesMultasYSancionatoriasI[] = [];
  totalRegistros = 0;

  historialesProyeccionesAnualesMultasYSancionatoriasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  historialProyeccionAnualMultaYSancionatoriaSeleccionado: HistorialProyeccionesAnualesMultasYSancionatoriasI | null = null;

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
    private historialProyeccionesAnualesMultasYSancionatoriasService: HistorialProyeccionesAnualesMultasYSancionatoriasService,
    private unidadesMilitaresService: UnidadesMilitaresService,
    private spinnerService: SpinnerService
  ) {
    this.historialesProyeccionesAnualesMultasYSancionatoriasForm = this.formBuilder.group({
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
    const palabraClave = (this.historialesProyeccionesAnualesMultasYSancionatoriasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.historialProyeccionesAnualesMultasYSancionatoriasService.findAllFinesAndSanctionsAnnualProjectionHistories(undefined, keyword, 'idHistorialProyeccionAnualMultaYSancionatoria', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE MULTAS Y SANCIONATORIAS: ', err);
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
    this.historialesProyeccionesAnualesMultasYSancionatorias = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.historialesProyeccionesAnualesMultasYSancionatoriasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', historialProyeccionAnualMultaYSancionatoria: HistorialProyeccionesAnualesMultasYSancionatoriasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.historialProyeccionAnualMultaYSancionatoriaSeleccionado = historialProyeccionAnualMultaYSancionatoria;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(historialProyeccionAnualMultaYSancionatoria: HistorialProyeccionesAnualesMultasYSancionatoriasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.historialProyeccionAnualMultaYSancionatoriaSeleccionado = historialProyeccionAnualMultaYSancionatoria;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.historialProyeccionAnualMultaYSancionatoriaSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.historialProyeccionAnualMultaYSancionatoriaSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE MULTA O SANCIONATORIA NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarHistorialProyeccionAnualMultaYSancionatoria(historialProyeccionAnualMultaYSancionatoria: HistorialProyeccionesAnualesMultasYSancionatoriasI): void {
    const esModificacion = !!historialProyeccionAnualMultaYSancionatoria.idHistorialProyeccionAnualMultaYSancionatoria;
    const solicitud = esModificacion
      ? this.historialProyeccionesAnualesMultasYSancionatoriasService.updateFinesAndSanctionsAnnualProjectionHistory(historialProyeccionAnualMultaYSancionatoria)
      : this.historialProyeccionesAnualesMultasYSancionatoriasService.addFinesAndSanctionsAnnualProjectionHistory(historialProyeccionAnualMultaYSancionatoria);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de multa o sancionatoria.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de multa o sancionatoria ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE MULTA O SANCIONATORIA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de multa o sancionatoria.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE MULTA O SANCIONATORIA A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarHistorialProyeccionAnualMultaYSancionatoria(idHistorialProyeccionAnualMultaYSancionatoria: number): void {
    this.historialProyeccionesAnualesMultasYSancionatoriasService.deleteFinesAndSanctionsAnnualProjectionHistory(idHistorialProyeccionAnualMultaYSancionatoria).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de multa o sancionatoria.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de multa o sancionatoria eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE MULTA O SANCIONATORIA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de multa o sancionatoria.');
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
