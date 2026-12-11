import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { HistorialProyeccionesAnualesAseosLimpInfraestI } from '../../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/historial-proyecciones-anuales-aseos-limp-infraest.interface';
import { HistorialProyeccionesAnualesAseosLimpInfraestService } from '../../../../../services/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/historial-proyecciones-anuales-aseos-limp-infraest.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelHistProyAnAseoLimpInfraestComponent } from '../add-upd-del-hist-proy-an-aseo-limp-infraest/add-upd-del-hist-proy-an-aseo-limp-infraest.component';
import { VistaHistProyAnAseoLimpInfraestComponent } from '../vista-hist-proy-an-aseo-limp-infraest/vista-hist-proy-an-aseo-limp-infraest.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PROYECCIONES DE ASEOS Y LIMPIEZAS (TABLA_HISTORIAL_PROYECCIONES_ANUALES_ASEOS_LIMP_INFRAEST). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-hist-proy-an-aseos-limp-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelHistProyAnAseoLimpInfraestComponent, VistaHistProyAnAseoLimpInfraestComponent, SemaforoContadoresComponent],
  templateUrl: './listado-hist-proy-an-aseos-limp-infraest.component.html',
  styleUrl: './listado-hist-proy-an-aseos-limp-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoHistProyAnAseosLimpInfraestComponent implements OnInit {

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: HistorialProyeccionesAnualesAseosLimpInfraestI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  historialesProyeccionesAnualesAseosLimpInfraest: HistorialProyeccionesAnualesAseosLimpInfraestI[] = [];
  totalRegistros = 0;

  historialesProyeccionesAnualesAseosLimpInfraestForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  historialProyeccionAnualAseoLimpInfraestSeleccionado: HistorialProyeccionesAnualesAseosLimpInfraestI | null = null;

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
    private historialProyeccionesAnualesAseosLimpInfraestService: HistorialProyeccionesAnualesAseosLimpInfraestService,
    private spinnerService: SpinnerService
  ) {
    this.historialesProyeccionesAnualesAseosLimpInfraestForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.accionListar();
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.historialesProyeccionesAnualesAseosLimpInfraestForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.historialProyeccionesAnualesAseosLimpInfraestService.findAllInfrastructureCleaningAnnualProjectionHistories(undefined, keyword, 'idHistorialProyeccionAnualAseoLimpInfraest', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE ASEOS Y LIMPIEZAS: ', err);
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
    this.historialesProyeccionesAnualesAseosLimpInfraest = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.historialesProyeccionesAnualesAseosLimpInfraestForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', historialProyeccionAnualAseoLimpInfraest: HistorialProyeccionesAnualesAseosLimpInfraestI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.historialProyeccionAnualAseoLimpInfraestSeleccionado = historialProyeccionAnualAseoLimpInfraest;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(historialProyeccionAnualAseoLimpInfraest: HistorialProyeccionesAnualesAseosLimpInfraestI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.historialProyeccionAnualAseoLimpInfraestSeleccionado = historialProyeccionAnualAseoLimpInfraest;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.historialProyeccionAnualAseoLimpInfraestSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.historialProyeccionAnualAseoLimpInfraestSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE ASEO Y LIMPIEZA NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarHistorialProyeccionAnualAseoLimpInfraest(historialProyeccionAnualAseoLimpInfraest: HistorialProyeccionesAnualesAseosLimpInfraestI): void {
    const esModificacion = !!historialProyeccionAnualAseoLimpInfraest.idHistorialProyeccionAnualAseoLimpInfraest;
    const solicitud = esModificacion
      ? this.historialProyeccionesAnualesAseosLimpInfraestService.updateInfrastructureCleaningAnnualProjectionHistory(historialProyeccionAnualAseoLimpInfraest)
      : this.historialProyeccionesAnualesAseosLimpInfraestService.addInfrastructureCleaningAnnualProjectionHistory(historialProyeccionAnualAseoLimpInfraest);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de aseo y limpieza.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de aseo y limpieza ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE ASEO Y LIMPIEZA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de aseo y limpieza.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE ASEO Y LIMPIEZA A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarHistorialProyeccionAnualAseoLimpInfraest(idHistorialProyeccionAnualAseoLimpInfraest: number): void {
    this.historialProyeccionesAnualesAseosLimpInfraestService.deleteInfrastructureCleaningAnnualProjectionHistory(idHistorialProyeccionAnualAseoLimpInfraest).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de aseo y limpieza.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de aseo y limpieza eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE ASEO Y LIMPIEZA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de aseo y limpieza.');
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
