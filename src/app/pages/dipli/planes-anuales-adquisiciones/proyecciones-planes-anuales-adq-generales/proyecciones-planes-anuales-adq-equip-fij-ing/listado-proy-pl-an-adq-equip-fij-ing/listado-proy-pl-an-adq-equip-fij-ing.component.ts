import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqEquipFijIngI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-equip-fij-ing/proyecciones-planes-anuales-adq-equip-fij-ing.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { ProyeccionesPlanesAnualesAdqEquipFijIngService } from '../../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-equip-fij-ing/proyecciones-planes-anuales-adq-equip-fij-ing.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelProyPlAnAdqEquipFijIngComponent } from '../add-upd-del-proy-pl-an-adq-equip-fij-ing/add-upd-del-proy-pl-an-adq-equip-fij-ing.component';
import { VistaProyPlAnAdqEquipFijIngComponent } from '../vista-proy-pl-an-adq-equip-fij-ing/vista-proy-pl-an-adq-equip-fij-ing.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS DE LA PROYECCIÓN GENERAL (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_EQUIP_FIJ_ING). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-proy-pl-an-adq-equip-fij-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProyPlAnAdqEquipFijIngComponent, VistaProyPlAnAdqEquipFijIngComponent, SemaforoContadoresComponent],
  templateUrl: './listado-proy-pl-an-adq-equip-fij-ing.component.html',
  styleUrl: './listado-proy-pl-an-adq-equip-fij-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProyPlAnAdqEquipFijIngComponent implements OnInit, OnChanges {

  //PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN GENERAL; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesPlanesAnualesAdqEquipFijIngI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesPlanesAnualesAdqEquipFijIng: ProyeccionesPlanesAnualesAdqEquipFijIngI[] = [];
  totalRegistros = 0;

  proyeccionesPlanesAnualesAdqEquipFijIngForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionPlanAnualAdqEquipFijIngSeleccionado: ProyeccionesPlanesAnualesAdqEquipFijIngI | null = null;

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
    private proyeccionesPlanesAnualesAdqEquipFijIngService: ProyeccionesPlanesAnualesAdqEquipFijIngService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesPlanesAnualesAdqEquipFijIngForm = this.formBuilder.group({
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
    const palabraClave = (this.proyeccionesPlanesAnualesAdqEquipFijIngForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionPlanAnualAdqGeneral = Number(this.proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral);

    this.proyeccionesPlanesAnualesAdqEquipFijIngService.findAllFixedEngineerEquipmentAnnualProcurementPlanProjections(undefined, keyword, idProyeccionPlanAnualAdqGeneral, 'idProyeccionPlanAnualAdqEquipFijIng', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN GENERAL DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral) === idProyeccionPlanAnualAdqGeneral);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS: ', err);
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
    this.proyeccionesPlanesAnualesAdqEquipFijIng = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesPlanesAnualesAdqEquipFijIngForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionPlanAnualAdqEquipFijIng: ProyeccionesPlanesAnualesAdqEquipFijIngI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionPlanAnualAdqEquipFijIngSeleccionado = proyeccionPlanAnualAdqEquipFijIng;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionPlanAnualAdqEquipFijIng: ProyeccionesPlanesAnualesAdqEquipFijIngI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqEquipFijIngSeleccionado = proyeccionPlanAnualAdqEquipFijIng;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionPlanAnualAdqEquipFijIngSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionPlanAnualAdqEquipFijIngSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE EQUIPOS FIJOS DE INGENIEROS NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionPlanAnualAdqEquipFijIng(proyeccionPlanAnualAdqEquipFijIng: ProyeccionesPlanesAnualesAdqEquipFijIngI): void {
    const esModificacion = !!proyeccionPlanAnualAdqEquipFijIng.idProyeccionPlanAnualAdqEquipFijIng;
    const solicitud = esModificacion
      ? this.proyeccionesPlanesAnualesAdqEquipFijIngService.updateFixedEngineerEquipmentAnnualProcurementPlanProjection(proyeccionPlanAnualAdqEquipFijIng)
      : this.proyeccionesPlanesAnualesAdqEquipFijIngService.addFixedEngineerEquipmentAnnualProcurementPlanProjection(proyeccionPlanAnualAdqEquipFijIng);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de equipos fijos de ingenieros.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de equipos fijos de ingenieros ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE EQUIPOS FIJOS DE INGENIEROS: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de equipos fijos de ingenieros.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE EQUIPOS FIJOS DE INGENIEROS A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionPlanAnualAdqEquipFijIng(idProyeccionPlanAnualAdqEquipFijIng: number): void {
    this.proyeccionesPlanesAnualesAdqEquipFijIngService.deleteFixedEngineerEquipmentAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqEquipFijIng).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de equipos fijos de ingenieros.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de equipos fijos de ingenieros eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE EQUIPOS FIJOS DE INGENIEROS: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de equipos fijos de ingenieros.');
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
