import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesSoatsLineasBlancasI } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/proyecciones-soats-lineas-blancas.interface';
import { ProyeccionesSoatsLineasBlancasService } from '../../../../../services/dipli/seguros-soat/proyecciones-soats-lineas-blancas/proyecciones-soats-lineas-blancas.service';
import { DocumentacionAnexaCotizProySoatsLinBlancService } from '../../../../../services/dipli/seguros-soat/proyecciones-soats-lineas-blancas/documentacion-anexa-cotiz-proy-soats-lin-blanc/documentacion-anexa-cotiz-proy-soats-lin-blanc.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelProySoatLineaBlancaComponent } from '../add-upd-del-proy-soat-linea-blanca/add-upd-del-proy-soat-linea-blanca.component';
import { VistaProySoatLineaBlancaComponent } from '../vista-proy-soat-linea-blanca/vista-proy-soat-linea-blanca.component';
import { ListadoDocAnexCotizProySoatsLinBlancComponent } from '../documentacion-anexa-cotiz-proy-soats-lin-blanc/listado-doc-anex-cotiz-proy-soats-lin-blanc/listado-doc-anex-cotiz-proy-soats-lin-blanc.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PROYECCIONES DE SOAT (TABLA_PROYECCIONES_SOATS_LINEAS_BLANCAS). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-proy-soats-lineas-blancas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProySoatLineaBlancaComponent, VistaProySoatLineaBlancaComponent, SemaforoContadoresComponent, ListadoDocAnexCotizProySoatsLinBlancComponent],
  templateUrl: './listado-proy-soats-lineas-blancas.component.html',
  styleUrl: './listado-proy-soats-lineas-blancas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProySoatsLineasBlancasComponent implements OnInit {

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesSoatsLineasBlancasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesSoatsLineasBlancas: ProyeccionesSoatsLineasBlancasI[] = [];
  totalRegistros = 0;

  //CANTIDAD DE DOCUMENTOS ANEXOS DE COTIZACIONES DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadDocAnexCotizProySoatsLinBlancPorRegistro: Map<number, number> | null = null;

  proyeccionesSoatsLineasBlancasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalDocAnexCotizProySoatsLinBlancVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionSoatLineaBlancaSeleccionado: ProyeccionesSoatsLineasBlancasI | null = null;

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
    private proyeccionesSoatsLineasBlancasService: ProyeccionesSoatsLineasBlancasService,
    private documentacionAnexaCotizProySoatsLinBlancService: DocumentacionAnexaCotizProySoatsLinBlancService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesSoatsLineasBlancasForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarCantidadDocAnexCotizProySoatsLinBlanc();
    this.accionListar();
  }

  //CARGA DOCUMENTOS ANEXOS DE COTIZACIONES Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadDocAnexCotizProySoatsLinBlanc(): void {
    this.cantidadDocAnexCotizProySoatsLinBlancPorRegistro = null;
    this.documentacionAnexaCotizProySoatsLinBlancService.findAllWhiteGoodsSoatProjectionQuotationDocuments().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionSoatLineaBlanca = registro.proyeccionSoatLineaBlancaDTO?.idProyeccionSoatLineaBlanca;
          if (idProyeccionSoatLineaBlanca !== undefined) cantidades.set(idProyeccionSoatLineaBlanca, (cantidades.get(idProyeccionSoatLineaBlanca) ?? 0) + 1);
        });
        this.cantidadDocAnexCotizProySoatsLinBlancPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR DOCUMENTOS ANEXOS DE COTIZACIONES: ', err)
    });
  }

  //CANTIDAD DE DOCUMENTOS ANEXOS DE COTIZACIONES DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadDocAnexCotizProySoatsLinBlanc(proyeccionSoatLineaBlanca: ProyeccionesSoatsLineasBlancasI): number | null {
    if (!this.cantidadDocAnexCotizProySoatsLinBlancPorRegistro) return null;
    return this.cantidadDocAnexCotizProySoatsLinBlancPorRegistro.get(proyeccionSoatLineaBlanca.idProyeccionSoatLineaBlanca ?? -1) ?? 0;
  }

  //ABRE DOCUMENTOS ANEXOS DE COTIZACIONES DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalDocAnexCotizProySoatsLinBlanc(proyeccionSoatLineaBlanca: ProyeccionesSoatsLineasBlancasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionSoatLineaBlancaSeleccionado = proyeccionSoatLineaBlanca;
      this.modalDocAnexCotizProySoatsLinBlancVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalDocAnexCotizProySoatsLinBlanc(): void {
    this.modalDocAnexCotizProySoatsLinBlancVisible = false;
    this.proyeccionSoatLineaBlancaSeleccionado = null;
    this.cargarCantidadDocAnexCotizProySoatsLinBlanc();
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.proyeccionesSoatsLineasBlancasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.proyeccionesSoatsLineasBlancasService.findAllWhiteGoodsSoatProjections(undefined, keyword, 'idProyeccionSoatLineaBlanca', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE SOAT: ', err);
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
    this.proyeccionesSoatsLineasBlancas = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesSoatsLineasBlancasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionSoatLineaBlanca: ProyeccionesSoatsLineasBlancasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionSoatLineaBlancaSeleccionado = proyeccionSoatLineaBlanca;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionSoatLineaBlanca: ProyeccionesSoatsLineasBlancasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionSoatLineaBlancaSeleccionado = proyeccionSoatLineaBlanca;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionSoatLineaBlancaSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionSoatLineaBlancaSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE SOAT NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionSoatLineaBlanca(proyeccionSoatLineaBlanca: ProyeccionesSoatsLineasBlancasI): void {
    const esModificacion = !!proyeccionSoatLineaBlanca.idProyeccionSoatLineaBlanca;
    const solicitud = esModificacion
      ? this.proyeccionesSoatsLineasBlancasService.updateWhiteGoodsSoatProjection(proyeccionSoatLineaBlanca)
      : this.proyeccionesSoatsLineasBlancasService.addWhiteGoodsSoatProjection(proyeccionSoatLineaBlanca);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de SOAT.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de SOAT ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE SOAT: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de SOAT.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE SOAT A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionSoatLineaBlanca(idProyeccionSoatLineaBlanca: number): void {
    this.proyeccionesSoatsLineasBlancasService.deleteWhiteGoodsSoatProjection(idProyeccionSoatLineaBlanca).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de SOAT.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de SOAT eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE SOAT: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de SOAT.');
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
