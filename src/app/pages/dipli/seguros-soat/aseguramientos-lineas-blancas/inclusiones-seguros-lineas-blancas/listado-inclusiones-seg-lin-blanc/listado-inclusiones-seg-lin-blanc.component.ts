import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { InclusionesSegurosLineasBlancasI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/inclusiones-seguros-lineas-blancas/inclusiones-seguros-lineas-blancas.interface';
import { AseguramientosLineasBlancasI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/aseguramientos-lineas-blancas.interface';
import { InclusionesSegurosLineasBlancasService } from '../../../../../../services/dipli/seguros-soat/aseguramientos-lineas-blancas/inclusiones-seguros-lineas-blancas/inclusiones-seguros-lineas-blancas.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelInclusionSegLinBlancComponent } from '../add-upd-del-inclusion-seg-lin-blanc/add-upd-del-inclusion-seg-lin-blanc.component';
import { VistaInclusionSegLinBlancComponent } from '../vista-inclusion-seg-lin-blanc/vista-inclusion-seg-lin-blanc.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//INCLUSIONES DE SEGUROS DE EL ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA (TABLA_INCLUSIONES_SEGUROS_LINEAS_BLANCAS). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-inclusiones-seg-lin-blanc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelInclusionSegLinBlancComponent, VistaInclusionSegLinBlancComponent, SemaforoContadoresComponent],
  templateUrl: './listado-inclusiones-seg-lin-blanc.component.html',
  styleUrl: './listado-inclusiones-seg-lin-blanc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoInclusionesSegLinBlancComponent implements OnInit, OnChanges {

  //ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA DUEÑO DEL LISTADO:
  @Input({ required: true }) aseguramientoLineaBlanca!: AseguramientosLineasBlancasI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: InclusionesSegurosLineasBlancasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  inclusionesSegurosLineasBlancas: InclusionesSegurosLineasBlancasI[] = [];
  totalRegistros = 0;

  inclusionesSegurosLineasBlancasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  inclusionSeguroLineaBlancaSeleccionado: InclusionesSegurosLineasBlancasI | null = null;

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
    private inclusionesSegurosLineasBlancasService: InclusionesSegurosLineasBlancasService,
    private spinnerService: SpinnerService
  ) {
    this.inclusionesSegurosLineasBlancasForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    //SIN CATÁLOGOS QUE CARGAR.
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['aseguramientoLineaBlanca'] && this.aseguramientoLineaBlanca?.idAseguramientoLineaBlanca) {
      this.buscar();
    }
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y EL ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.inclusionesSegurosLineasBlancasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idAseguramientoLineaBlanca = Number(this.aseguramientoLineaBlanca.idAseguramientoLineaBlanca);

    this.inclusionesSegurosLineasBlancasService.findAllWhiteGoodsInsuranceInclusions(undefined, keyword, idAseguramientoLineaBlanca, 'idInclusionSeguroLineaBlanca', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE EL ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA DUEÑO DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.aseguramientoLineaBlancaDTO?.idAseguramientoLineaBlanca) === idAseguramientoLineaBlanca);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR INCLUSIONES DE SEGUROS: ', err);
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
    this.inclusionesSegurosLineasBlancas = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.inclusionesSegurosLineasBlancasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', inclusionSeguroLineaBlanca: InclusionesSegurosLineasBlancasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.inclusionSeguroLineaBlancaSeleccionado = inclusionSeguroLineaBlanca;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(inclusionSeguroLineaBlanca: InclusionesSegurosLineasBlancasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.inclusionSeguroLineaBlancaSeleccionado = inclusionSeguroLineaBlanca;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.inclusionSeguroLineaBlancaSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.inclusionSeguroLineaBlancaSeleccionado = null;
  }

  //RECIBE LA INCLUSIÓN DE SEGURO NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarInclusionSeguroLineaBlanca(inclusionSeguroLineaBlanca: InclusionesSegurosLineasBlancasI): void {
    const esModificacion = !!inclusionSeguroLineaBlanca.idInclusionSeguroLineaBlanca;
    const solicitud = esModificacion
      ? this.inclusionesSegurosLineasBlancasService.updateWhiteGoodsInsuranceInclusion(inclusionSeguroLineaBlanca)
      : this.inclusionesSegurosLineasBlancasService.addWhiteGoodsInsuranceInclusion(inclusionSeguroLineaBlanca);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la inclusión de seguro.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Inclusión de seguro ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR INCLUSIÓN DE SEGURO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la inclusión de seguro.');
      }
    });
  }

  //RECIBE EL ID DE LA INCLUSIÓN DE SEGURO A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarInclusionSeguroLineaBlanca(idInclusionSeguroLineaBlanca: number): void {
    this.inclusionesSegurosLineasBlancasService.deleteWhiteGoodsInsuranceInclusion(idInclusionSeguroLineaBlanca).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la inclusión de seguro.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Inclusión de seguro eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR INCLUSIÓN DE SEGURO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la inclusión de seguro.');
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
