import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesPlanesAnualesArrendamientosI } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/proyecciones-planes-anuales-arrendamientos.interface';
import { InfraestructurasArrendadasI } from '../../../../../interfaces/digei/finca-raiz/infraestructuras-arrendadas/infraestructuras-arrendadas.interface';
import { ProyeccionesPlanesAnualesArrendamientosService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/proyecciones-planes-anuales-arrendamientos.service';
import { InfraestructurasArrendadasService } from '../../../../../services/digei/finca-raiz/infraestructuras-arrendadas/infraestructuras-arrendadas.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelProyPlAnArrendamientoComponent } from '../add-upd-del-proy-pl-an-arrendamiento/add-upd-del-proy-pl-an-arrendamiento.component';
import { VistaProyPlAnArrendamientoComponent } from '../vista-proy-pl-an-arrendamiento/vista-proy-pl-an-arrendamiento.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PROYECCIONES DE ARRENDAMIENTOS (TABLA_PROYECCIONES_PLANES_ANUALES_ARRENDAMIENTOS). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-proy-pl-an-arrendamientos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProyPlAnArrendamientoComponent, VistaProyPlAnArrendamientoComponent, SemaforoContadoresComponent],
  templateUrl: './listado-proy-pl-an-arrendamientos.component.html',
  styleUrl: './listado-proy-pl-an-arrendamientos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProyPlAnArrendamientosComponent implements OnInit {

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  infraestructurasArrendadas: InfraestructurasArrendadasI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesPlanesAnualesArrendamientosI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesPlanesAnualesArrendamientos: ProyeccionesPlanesAnualesArrendamientosI[] = [];
  totalRegistros = 0;

  proyeccionesPlanesAnualesArrendamientosForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionPlanAnualArrendamientoSeleccionado: ProyeccionesPlanesAnualesArrendamientosI | null = null;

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
    private proyeccionesPlanesAnualesArrendamientosService: ProyeccionesPlanesAnualesArrendamientosService,
    private infraestructurasArrendadasService: InfraestructurasArrendadasService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesPlanesAnualesArrendamientosForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarInfraestructurasArrendadas();
    this.accionListar();
  }

  //CARGA EL CATÁLOGO DE INFRAESTRUCTURAS ARRENDADAS DESDE EL BACKEND:
  private cargarInfraestructurasArrendadas(): void {
    this.infraestructurasArrendadasService.findAllRentedInfrastructures(undefined, undefined, 'denominacionInfraestructuraArrendada', 'ASC')
      .subscribe({
        next: (infraestructurasArrendadas) => {
          this.infraestructurasArrendadas = infraestructurasArrendadas;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR INFRAESTRUCTURAS ARRENDADAS: ', err)
      });
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.proyeccionesPlanesAnualesArrendamientosForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.proyeccionesPlanesAnualesArrendamientosService.findAllLeaseAnnualPlanProjections(undefined, keyword, 'idProyeccionPlanAnualArrendamiento', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE ARRENDAMIENTOS: ', err);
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
    this.proyeccionesPlanesAnualesArrendamientos = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesPlanesAnualesArrendamientosForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionPlanAnualArrendamiento: ProyeccionesPlanesAnualesArrendamientosI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionPlanAnualArrendamientoSeleccionado = proyeccionPlanAnualArrendamiento;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionPlanAnualArrendamiento: ProyeccionesPlanesAnualesArrendamientosI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualArrendamientoSeleccionado = proyeccionPlanAnualArrendamiento;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionPlanAnualArrendamientoSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionPlanAnualArrendamientoSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE ARRENDAMIENTO NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionPlanAnualArrendamiento(proyeccionPlanAnualArrendamiento: ProyeccionesPlanesAnualesArrendamientosI): void {
    const esModificacion = !!proyeccionPlanAnualArrendamiento.idProyeccionPlanAnualArrendamiento;
    const solicitud = esModificacion
      ? this.proyeccionesPlanesAnualesArrendamientosService.updateLeaseAnnualPlanProjection(proyeccionPlanAnualArrendamiento)
      : this.proyeccionesPlanesAnualesArrendamientosService.addLeaseAnnualPlanProjection(proyeccionPlanAnualArrendamiento);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de arrendamiento.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de arrendamiento ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE ARRENDAMIENTO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de arrendamiento.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE ARRENDAMIENTO A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionPlanAnualArrendamiento(idProyeccionPlanAnualArrendamiento: number): void {
    this.proyeccionesPlanesAnualesArrendamientosService.deleteLeaseAnnualPlanProjection(idProyeccionPlanAnualArrendamiento).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de arrendamiento.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de arrendamiento eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE ARRENDAMIENTO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de arrendamiento.');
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
