import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesPlanesAnualesAsegBienesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-aseg-bienes/proyecciones-planes-anuales-aseg-bienes.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { ProyeccionesPlanesAnualesAsegBienesService } from '../../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-aseg-bienes/proyecciones-planes-anuales-aseg-bienes.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelProyPlAnAsegBienComponent } from '../add-upd-del-proy-pl-an-aseg-bien/add-upd-del-proy-pl-an-aseg-bien.component';
import { VistaProyPlAnAsegBienComponent } from '../vista-proy-pl-an-aseg-bien/vista-proy-pl-an-aseg-bien.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//PROYECCIONES DE ASEGURAMIENTOS DE BIENES DE LA PROYECCIÓN GENERAL (TABLA_PROYECCIONES_PLANES_ANUALES_ASEG_BIENES). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-proy-pl-an-aseg-bienes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProyPlAnAsegBienComponent, VistaProyPlAnAsegBienComponent, SemaforoContadoresComponent],
  templateUrl: './listado-proy-pl-an-aseg-bienes.component.html',
  styleUrl: './listado-proy-pl-an-aseg-bienes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProyPlAnAsegBienesComponent implements OnInit, OnChanges {

  //PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN GENERAL; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesPlanesAnualesAsegBienesI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesPlanesAnualesAsegBienes: ProyeccionesPlanesAnualesAsegBienesI[] = [];
  totalRegistros = 0;

  proyeccionesPlanesAnualesAsegBienesForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionPlanAnualAsegBienSeleccionado: ProyeccionesPlanesAnualesAsegBienesI | null = null;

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
    private proyeccionesPlanesAnualesAsegBienesService: ProyeccionesPlanesAnualesAsegBienesService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesPlanesAnualesAsegBienesForm = this.formBuilder.group({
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
    const palabraClave = (this.proyeccionesPlanesAnualesAsegBienesForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionPlanAnualAdqGeneral = Number(this.proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral);

    this.proyeccionesPlanesAnualesAsegBienesService.findAllAssetInsuranceAnnualPlanProjections(undefined, keyword, idProyeccionPlanAnualAdqGeneral, 'idProyeccionPlanAnualAsegBien', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral) === idProyeccionPlanAnualAdqGeneral);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE ASEGURAMIENTOS DE BIENES: ', err);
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
    this.proyeccionesPlanesAnualesAsegBienes = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesPlanesAnualesAsegBienesForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionPlanAnualAsegBien: ProyeccionesPlanesAnualesAsegBienesI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionPlanAnualAsegBienSeleccionado = proyeccionPlanAnualAsegBien;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionPlanAnualAsegBien: ProyeccionesPlanesAnualesAsegBienesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAsegBienSeleccionado = proyeccionPlanAnualAsegBien;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionPlanAnualAsegBienSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionPlanAnualAsegBienSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE ASEGURAMIENTO DE BIENES NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionPlanAnualAsegBien(proyeccionPlanAnualAsegBien: ProyeccionesPlanesAnualesAsegBienesI): void {
    const esModificacion = !!proyeccionPlanAnualAsegBien.idProyeccionPlanAnualAsegBien;
    const solicitud = esModificacion
      ? this.proyeccionesPlanesAnualesAsegBienesService.updateAssetInsuranceAnnualPlanProjection(proyeccionPlanAnualAsegBien)
      : this.proyeccionesPlanesAnualesAsegBienesService.addAssetInsuranceAnnualPlanProjection(proyeccionPlanAnualAsegBien);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de aseguramiento de bienes.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de aseguramiento de bienes ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE ASEGURAMIENTO DE BIENES: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de aseguramiento de bienes.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE ASEGURAMIENTO DE BIENES A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionPlanAnualAsegBien(idProyeccionPlanAnualAsegBien: number): void {
    this.proyeccionesPlanesAnualesAsegBienesService.deleteAssetInsuranceAnnualPlanProjection(idProyeccionPlanAnualAsegBien).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de aseguramiento de bienes.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de aseguramiento de bienes eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE ASEGURAMIENTO DE BIENES: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de aseguramiento de bienes.');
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
