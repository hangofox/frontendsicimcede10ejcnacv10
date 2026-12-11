import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesPlanesAnualesPozosI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-pozos/proyecciones-planes-anuales-pozos.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { TiposMantenimientosPozosI } from '../../../../../../interfaces/dipli/tipos-mantenimientos-pozos/tipos-mantenimientos-pozos.interface';
import { ProyeccionesPlanesAnualesPozosService } from '../../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-pozos/proyecciones-planes-anuales-pozos.service';
import { TiposMantenimientosPozosService } from '../../../../../../services/dipli/tipos-mantenimientos-pozos/tipos-mantenimientos-pozos.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelProyPlAnPozoComponent } from '../add-upd-del-proy-pl-an-pozo/add-upd-del-proy-pl-an-pozo.component';
import { VistaProyPlAnPozoComponent } from '../vista-proy-pl-an-pozo/vista-proy-pl-an-pozo.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//PROYECCIONES DE POZOS DE LA PROYECCIÓN GENERAL (TABLA_PROYECCIONES_PLANES_ANUALES_POZOS). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-proy-pl-an-pozos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProyPlAnPozoComponent, VistaProyPlAnPozoComponent, SemaforoContadoresComponent],
  templateUrl: './listado-proy-pl-an-pozos.component.html',
  styleUrl: './listado-proy-pl-an-pozos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProyPlAnPozosComponent implements OnInit, OnChanges {

  //PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  tiposMantenimientosPozos: TiposMantenimientosPozosI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN GENERAL; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesPlanesAnualesPozosI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesPlanesAnualesPozos: ProyeccionesPlanesAnualesPozosI[] = [];
  totalRegistros = 0;

  proyeccionesPlanesAnualesPozosForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionPlanAnualPozoSeleccionado: ProyeccionesPlanesAnualesPozosI | null = null;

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
    private proyeccionesPlanesAnualesPozosService: ProyeccionesPlanesAnualesPozosService,
    private tiposMantenimientosPozosService: TiposMantenimientosPozosService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesPlanesAnualesPozosForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarTiposMantenimientosPozos();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proyeccionPlanAnualAdqGeneral'] && this.proyeccionPlanAnualAdqGeneral?.idProyeccionPlanAnualAdqGeneral) {
      this.buscar();
    }
  }

  //CARGA EL CATÁLOGO DE TIPOS DE MANTENIMIENTOS DE POZOS DESDE EL BACKEND:
  private cargarTiposMantenimientosPozos(): void {
    this.tiposMantenimientosPozosService.findAllTypesOfWellMaintenance(undefined, undefined, 'nombreTipoMantenimientoPozo', 'ASC')
      .subscribe({
        next: (tiposMantenimientosPozos) => {
          this.tiposMantenimientosPozos = tiposMantenimientosPozos;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR TIPOS DE MANTENIMIENTOS DE POZOS: ', err)
      });
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y LA PROYECCIÓN GENERAL (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.proyeccionesPlanesAnualesPozosForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionPlanAnualAdqGeneral = Number(this.proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral);

    this.proyeccionesPlanesAnualesPozosService.findAllWellAnnualPlanProjections(undefined, keyword, idProyeccionPlanAnualAdqGeneral, 'idProyeccionPlanAnualPozo', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral) === idProyeccionPlanAnualAdqGeneral);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE POZOS: ', err);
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
    this.proyeccionesPlanesAnualesPozos = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesPlanesAnualesPozosForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionPlanAnualPozo: ProyeccionesPlanesAnualesPozosI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionPlanAnualPozoSeleccionado = proyeccionPlanAnualPozo;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionPlanAnualPozo: ProyeccionesPlanesAnualesPozosI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualPozoSeleccionado = proyeccionPlanAnualPozo;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionPlanAnualPozoSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionPlanAnualPozoSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE POZO NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionPlanAnualPozo(proyeccionPlanAnualPozo: ProyeccionesPlanesAnualesPozosI): void {
    const esModificacion = !!proyeccionPlanAnualPozo.idProyeccionPlanAnualPozo;
    const solicitud = esModificacion
      ? this.proyeccionesPlanesAnualesPozosService.updateWellAnnualPlanProjection(proyeccionPlanAnualPozo)
      : this.proyeccionesPlanesAnualesPozosService.addWellAnnualPlanProjection(proyeccionPlanAnualPozo);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de pozo.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de pozo ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE POZO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de pozo.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE POZO A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionPlanAnualPozo(idProyeccionPlanAnualPozo: number): void {
    this.proyeccionesPlanesAnualesPozosService.deleteWellAnnualPlanProjection(idProyeccionPlanAnualPozo).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de pozo.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de pozo eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE POZO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de pozo.');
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
