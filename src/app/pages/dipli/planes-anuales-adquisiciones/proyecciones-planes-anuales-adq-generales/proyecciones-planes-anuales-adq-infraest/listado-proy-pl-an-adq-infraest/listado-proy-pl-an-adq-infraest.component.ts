import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqInfraestI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-infraest/proyecciones-planes-anuales-adq-infraest.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { ProyeccionesPlanesAnualesAdqInfraestService } from '../../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-infraest/proyecciones-planes-anuales-adq-infraest.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelProyPlAnAdqInfraestComponent } from '../add-upd-del-proy-pl-an-adq-infraest/add-upd-del-proy-pl-an-adq-infraest.component';
import { VistaProyPlAnAdqInfraestComponent } from '../vista-proy-pl-an-adq-infraest/vista-proy-pl-an-adq-infraest.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//PROYECCIONES DE INFRAESTRUCTURAS DE LA PROYECCIÓN GENERAL (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_INFRAEST). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-proy-pl-an-adq-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProyPlAnAdqInfraestComponent, VistaProyPlAnAdqInfraestComponent, SemaforoContadoresComponent],
  templateUrl: './listado-proy-pl-an-adq-infraest.component.html',
  styleUrl: './listado-proy-pl-an-adq-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProyPlAnAdqInfraestComponent implements OnInit, OnChanges {

  //PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN GENERAL; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesPlanesAnualesAdqInfraestI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesPlanesAnualesAdqInfraest: ProyeccionesPlanesAnualesAdqInfraestI[] = [];
  totalRegistros = 0;

  proyeccionesPlanesAnualesAdqInfraestForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionPlanAnualAdqInfraestSeleccionado: ProyeccionesPlanesAnualesAdqInfraestI | null = null;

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
    private proyeccionesPlanesAnualesAdqInfraestService: ProyeccionesPlanesAnualesAdqInfraestService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesPlanesAnualesAdqInfraestForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    //SIN CATÁLOGOS QUE CARGAR.
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proyeccionPlanAnualAdqGeneral'] && this.proyeccionPlanAnualAdqGeneral?.idProyeccionPlanAnualAdqGeneral) {
      this.buscar();
    }
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y LA PROYECCIÓN GENERAL (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.proyeccionesPlanesAnualesAdqInfraestForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionPlanAnualAdqGeneral = Number(this.proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral);

    this.proyeccionesPlanesAnualesAdqInfraestService.findAllInfrastructureAnnualProcurementPlanProjections(undefined, keyword, idProyeccionPlanAnualAdqGeneral, 'idProyeccionPlanAnualAdqInfraest', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral) === idProyeccionPlanAnualAdqGeneral);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE INFRAESTRUCTURAS: ', err);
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
    this.proyeccionesPlanesAnualesAdqInfraest = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesPlanesAnualesAdqInfraestForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionPlanAnualAdqInfraest: ProyeccionesPlanesAnualesAdqInfraestI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionPlanAnualAdqInfraestSeleccionado = proyeccionPlanAnualAdqInfraest;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionPlanAnualAdqInfraest: ProyeccionesPlanesAnualesAdqInfraestI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqInfraestSeleccionado = proyeccionPlanAnualAdqInfraest;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionPlanAnualAdqInfraestSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionPlanAnualAdqInfraestSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE INFRAESTRUCTURA NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionPlanAnualAdqInfraest(proyeccionPlanAnualAdqInfraest: ProyeccionesPlanesAnualesAdqInfraestI): void {
    const esModificacion = !!proyeccionPlanAnualAdqInfraest.idProyeccionPlanAnualAdqInfraest;
    const solicitud = esModificacion
      ? this.proyeccionesPlanesAnualesAdqInfraestService.updateInfrastructureAnnualProcurementPlanProjection(proyeccionPlanAnualAdqInfraest)
      : this.proyeccionesPlanesAnualesAdqInfraestService.addInfrastructureAnnualProcurementPlanProjection(proyeccionPlanAnualAdqInfraest);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de infraestructura.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de infraestructura ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE INFRAESTRUCTURA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de infraestructura.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE INFRAESTRUCTURA A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionPlanAnualAdqInfraest(idProyeccionPlanAnualAdqInfraest: number): void {
    this.proyeccionesPlanesAnualesAdqInfraestService.deleteInfrastructureAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqInfraest).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de infraestructura.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de infraestructura eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE INFRAESTRUCTURA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de infraestructura.');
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
