import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { AseguramientosLineasBlancasI } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/aseguramientos-lineas-blancas.interface';
import { AseguradorasI } from '../../../../../interfaces/seguros/seguros.interface';
import { TiposResponsabilidadesContractualesI } from '../../../../../interfaces/dipli/tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.interface';
import { AseguramientosLineasBlancasService } from '../../../../../services/dipli/seguros-soat/aseguramientos-lineas-blancas/aseguramientos-lineas-blancas.service';
import { AseguradorasService } from '../../../../../services/seguros/aseguradoras/aseguradoras.service';
import { TiposResponsabilidadesContractualesService } from '../../../../../services/dipli/tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.service';
import { InclusionesSegurosLineasBlancasService } from '../../../../../services/dipli/seguros-soat/aseguramientos-lineas-blancas/inclusiones-seguros-lineas-blancas/inclusiones-seguros-lineas-blancas.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelAseguramientoLineaBlancaComponent } from '../add-upd-del-aseguramiento-linea-blanca/add-upd-del-aseguramiento-linea-blanca.component';
import { VistaAseguramientoLineaBlancaComponent } from '../vista-aseguramiento-linea-blanca/vista-aseguramiento-linea-blanca.component';
import { ListadoInclusionesSegLinBlancComponent } from '../inclusiones-seguros-lineas-blancas/listado-inclusiones-seg-lin-blanc/listado-inclusiones-seg-lin-blanc.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE ASEGURAMIENTOS DE EQUIPOS DE LÍNEA BLANCA (TABLA_ASEGURAMIENTOS_LINEAS_BLANCAS). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-aseguramientos-lineas-blancas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelAseguramientoLineaBlancaComponent, VistaAseguramientoLineaBlancaComponent, SemaforoContadoresComponent, ListadoInclusionesSegLinBlancComponent],
  templateUrl: './listado-aseguramientos-lineas-blancas.component.html',
  styleUrl: './listado-aseguramientos-lineas-blancas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoAseguramientosLineasBlancasComponent implements OnInit {

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  aseguradoras: AseguradorasI[] = [];
  tiposResponsabilidadesContractuales: TiposResponsabilidadesContractualesI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: AseguramientosLineasBlancasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  aseguramientosLineasBlancas: AseguramientosLineasBlancasI[] = [];
  totalRegistros = 0;

  //CANTIDAD DE INCLUSIONES DE SEGUROS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadInclusionesSegLinBlancPorRegistro: Map<number, number> | null = null;

  aseguramientosLineasBlancasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalInclusionesSegLinBlancVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  aseguramientoLineaBlancaSeleccionado: AseguramientosLineasBlancasI | null = null;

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
    private aseguramientosLineasBlancasService: AseguramientosLineasBlancasService,
    private aseguradorasService: AseguradorasService,
    private tiposResponsabilidadesContractualesService: TiposResponsabilidadesContractualesService,
    private inclusionesSegurosLineasBlancasService: InclusionesSegurosLineasBlancasService,
    private spinnerService: SpinnerService
  ) {
    this.aseguramientosLineasBlancasForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarAseguradoras();
    this.cargarTiposResponsabilidadesContractuales();
    this.cargarCantidadInclusionesSegLinBlanc();
    this.accionListar();
  }

  //CARGA EL CATÁLOGO DE ASEGURADORAS DESDE EL BACKEND:
  private cargarAseguradoras(): void {
    this.aseguradorasService.findAllInsurers(undefined, undefined, 'nombreAseguradora', 'ASC')
      .subscribe({
        next: (aseguradoras) => {
          this.aseguradoras = aseguradoras;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR ASEGURADORAS: ', err)
      });
  }

  //CARGA EL CATÁLOGO DE TIPOS DE RESPONSABILIDADES CONTRACTUALES DESDE EL BACKEND:
  private cargarTiposResponsabilidadesContractuales(): void {
    this.tiposResponsabilidadesContractualesService.findAllTypesOfContractualLiabilities(undefined, undefined, 'nombreTipoResponsabilidadContractual', 'ASC')
      .subscribe({
        next: (tiposResponsabilidadesContractuales) => {
          this.tiposResponsabilidadesContractuales = tiposResponsabilidadesContractuales;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR TIPOS DE RESPONSABILIDADES CONTRACTUALES: ', err)
      });
  }

  //CARGA INCLUSIONES DE SEGUROS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadInclusionesSegLinBlanc(): void {
    this.cantidadInclusionesSegLinBlancPorRegistro = null;
    this.inclusionesSegurosLineasBlancasService.findAllWhiteGoodsInsuranceInclusions().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idAseguramientoLineaBlanca = registro.aseguramientoLineaBlancaDTO?.idAseguramientoLineaBlanca;
          if (idAseguramientoLineaBlanca !== undefined) cantidades.set(idAseguramientoLineaBlanca, (cantidades.get(idAseguramientoLineaBlanca) ?? 0) + 1);
        });
        this.cantidadInclusionesSegLinBlancPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR INCLUSIONES DE SEGUROS: ', err)
    });
  }

  //CANTIDAD DE INCLUSIONES DE SEGUROS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadInclusionesSegLinBlanc(aseguramientoLineaBlanca: AseguramientosLineasBlancasI): number | null {
    if (!this.cantidadInclusionesSegLinBlancPorRegistro) return null;
    return this.cantidadInclusionesSegLinBlancPorRegistro.get(aseguramientoLineaBlanca.idAseguramientoLineaBlanca ?? -1) ?? 0;
  }

  //ABRE INCLUSIONES DE SEGUROS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalInclusionesSegLinBlanc(aseguramientoLineaBlanca: AseguramientosLineasBlancasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.aseguramientoLineaBlancaSeleccionado = aseguramientoLineaBlanca;
      this.modalInclusionesSegLinBlancVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalInclusionesSegLinBlanc(): void {
    this.modalInclusionesSegLinBlancVisible = false;
    this.aseguramientoLineaBlancaSeleccionado = null;
    this.cargarCantidadInclusionesSegLinBlanc();
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.aseguramientosLineasBlancasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.aseguramientosLineasBlancasService.findAllWhiteGoodsInsurances(undefined, keyword, 'idAseguramientoLineaBlanca', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR ASEGURAMIENTOS DE EQUIPOS DE LÍNEA BLANCA: ', err);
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
    this.aseguramientosLineasBlancas = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.aseguramientosLineasBlancasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', aseguramientoLineaBlanca: AseguramientosLineasBlancasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.aseguramientoLineaBlancaSeleccionado = aseguramientoLineaBlanca;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(aseguramientoLineaBlanca: AseguramientosLineasBlancasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.aseguramientoLineaBlancaSeleccionado = aseguramientoLineaBlanca;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.aseguramientoLineaBlancaSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.aseguramientoLineaBlancaSeleccionado = null;
  }

  //RECIBE EL ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA NUEVO O MODIFICADO DESDE EL MODAL Y LO ENVÍA AL BACKEND (POST SI ES NUEVO, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarAseguramientoLineaBlanca(aseguramientoLineaBlanca: AseguramientosLineasBlancasI): void {
    const esModificacion = !!aseguramientoLineaBlanca.idAseguramientoLineaBlanca;
    const solicitud = esModificacion
      ? this.aseguramientosLineasBlancasService.updateWhiteGoodsInsurance(aseguramientoLineaBlanca)
      : this.aseguramientosLineasBlancasService.addWhiteGoodsInsurance(aseguramientoLineaBlanca);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar el aseguramiento de equipo de línea blanca.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Aseguramiento de equipo de línea blanca ' + (esModificacion ? 'modificado' : 'creado') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar el aseguramiento de equipo de línea blanca.');
      }
    });
  }

  //RECIBE EL ID DEL ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarAseguramientoLineaBlanca(idAseguramientoLineaBlanca: number): void {
    this.aseguramientosLineasBlancasService.deleteWhiteGoodsInsurance(idAseguramientoLineaBlanca).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar el aseguramiento de equipo de línea blanca.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Aseguramiento de equipo de línea blanca eliminado correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR ASEGURAMIENTO DE EQUIPO DE LÍNEA BLANCA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar el aseguramiento de equipo de línea blanca.');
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
