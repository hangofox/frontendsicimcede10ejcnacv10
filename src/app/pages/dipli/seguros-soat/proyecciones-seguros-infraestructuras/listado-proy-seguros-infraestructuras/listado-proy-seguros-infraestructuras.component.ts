import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesSegurosInfraestructurasI } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { ProyeccionesSegurosInfraestructurasService } from '../../../../../services/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.service';
import { ContratosProyeccionesSegurosInfraestructurasService } from '../../../../../services/dipli/seguros-soat/proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras.service';
import { InclusionesSegurosInfraestructurasService } from '../../../../../services/dipli/seguros-soat/proyecciones-seguros-infraestructuras/inclusiones-seguros-infraestructuras/inclusiones-seguros-infraestructuras.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelProySeguroInfraestructuraComponent } from '../add-upd-del-proy-seguro-infraestructura/add-upd-del-proy-seguro-infraestructura.component';
import { VistaProySeguroInfraestructuraComponent } from '../vista-proy-seguro-infraestructura/vista-proy-seguro-infraestructura.component';
import { ListadoContratosProySegInfraestComponent } from '../contratos-proyecciones-seguros-infraestructuras/listado-contratos-proy-seg-infraest/listado-contratos-proy-seg-infraest.component';
import { ListadoInclusionesSegInfraestComponent } from '../inclusiones-seguros-infraestructuras/listado-inclusiones-seg-infraest/listado-inclusiones-seg-infraest.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PROYECCIONES DE SEGUROS DE INFRAESTRUCTURAS (TABLA_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-proy-seguros-infraestructuras',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProySeguroInfraestructuraComponent, VistaProySeguroInfraestructuraComponent, SemaforoContadoresComponent, ListadoContratosProySegInfraestComponent, ListadoInclusionesSegInfraestComponent],
  templateUrl: './listado-proy-seguros-infraestructuras.component.html',
  styleUrl: './listado-proy-seguros-infraestructuras.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProySegurosInfraestructurasComponent implements OnInit {

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesSegurosInfraestructurasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesSegurosInfraestructuras: ProyeccionesSegurosInfraestructurasI[] = [];
  totalRegistros = 0;

  //CANTIDAD DE CONTRATOS DE SEGUROS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadContratosProySegInfraestPorRegistro: Map<number, number> | null = null;
  //CANTIDAD DE INCLUSIONES DE SEGUROS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadInclusionesSegInfraestPorRegistro: Map<number, number> | null = null;

  proyeccionesSegurosInfraestructurasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalContratosProySegInfraestVisible = false;
  modalInclusionesSegInfraestVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionSeguroInfraestructuraSeleccionado: ProyeccionesSegurosInfraestructurasI | null = null;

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
    private proyeccionesSegurosInfraestructurasService: ProyeccionesSegurosInfraestructurasService,
    private contratosProyeccionesSegurosInfraestructurasService: ContratosProyeccionesSegurosInfraestructurasService,
    private inclusionesSegurosInfraestructurasService: InclusionesSegurosInfraestructurasService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesSegurosInfraestructurasForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarCantidadContratosProySegInfraest();
    this.cargarCantidadInclusionesSegInfraest();
    this.accionListar();
  }

  //CARGA CONTRATOS DE SEGUROS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadContratosProySegInfraest(): void {
    this.cantidadContratosProySegInfraestPorRegistro = null;
    this.contratosProyeccionesSegurosInfraestructurasService.findAllInfrastructureInsuranceProjectionContracts().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionSeguroInfraestructura = registro.proyeccionSeguroInfraestructuraDTO?.idProyeccionSeguroInfraestructura;
          if (idProyeccionSeguroInfraestructura !== undefined) cantidades.set(idProyeccionSeguroInfraestructura, (cantidades.get(idProyeccionSeguroInfraestructura) ?? 0) + 1);
        });
        this.cantidadContratosProySegInfraestPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR CONTRATOS DE SEGUROS: ', err)
    });
  }

  //CANTIDAD DE CONTRATOS DE SEGUROS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadContratosProySegInfraest(proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI): number | null {
    if (!this.cantidadContratosProySegInfraestPorRegistro) return null;
    return this.cantidadContratosProySegInfraestPorRegistro.get(proyeccionSeguroInfraestructura.idProyeccionSeguroInfraestructura ?? -1) ?? 0;
  }

  //ABRE CONTRATOS DE SEGUROS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalContratosProySegInfraest(proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionSeguroInfraestructuraSeleccionado = proyeccionSeguroInfraestructura;
      this.modalContratosProySegInfraestVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalContratosProySegInfraest(): void {
    this.modalContratosProySegInfraestVisible = false;
    this.proyeccionSeguroInfraestructuraSeleccionado = null;
    this.cargarCantidadContratosProySegInfraest();
  }

  //CARGA INCLUSIONES DE SEGUROS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadInclusionesSegInfraest(): void {
    this.cantidadInclusionesSegInfraestPorRegistro = null;
    this.inclusionesSegurosInfraestructurasService.findAllInfrastructureInsuranceInclusions().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionSeguroInfraestructura = registro.proyeccionSeguroInfraestructuraDTO?.idProyeccionSeguroInfraestructura;
          if (idProyeccionSeguroInfraestructura !== undefined) cantidades.set(idProyeccionSeguroInfraestructura, (cantidades.get(idProyeccionSeguroInfraestructura) ?? 0) + 1);
        });
        this.cantidadInclusionesSegInfraestPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR INCLUSIONES DE SEGUROS: ', err)
    });
  }

  //CANTIDAD DE INCLUSIONES DE SEGUROS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadInclusionesSegInfraest(proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI): number | null {
    if (!this.cantidadInclusionesSegInfraestPorRegistro) return null;
    return this.cantidadInclusionesSegInfraestPorRegistro.get(proyeccionSeguroInfraestructura.idProyeccionSeguroInfraestructura ?? -1) ?? 0;
  }

  //ABRE INCLUSIONES DE SEGUROS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalInclusionesSegInfraest(proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionSeguroInfraestructuraSeleccionado = proyeccionSeguroInfraestructura;
      this.modalInclusionesSegInfraestVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalInclusionesSegInfraest(): void {
    this.modalInclusionesSegInfraestVisible = false;
    this.proyeccionSeguroInfraestructuraSeleccionado = null;
    this.cargarCantidadInclusionesSegInfraest();
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.proyeccionesSegurosInfraestructurasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.proyeccionesSegurosInfraestructurasService.findAllInfrastructureInsuranceProjections(undefined, keyword, 'idProyeccionSeguroInfraestructura', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES DE SEGUROS DE INFRAESTRUCTURAS: ', err);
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
    this.proyeccionesSegurosInfraestructuras = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesSegurosInfraestructurasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionSeguroInfraestructuraSeleccionado = proyeccionSeguroInfraestructura;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionSeguroInfraestructuraSeleccionado = proyeccionSeguroInfraestructura;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionSeguroInfraestructuraSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionSeguroInfraestructuraSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionSeguroInfraestructura(proyeccionSeguroInfraestructura: ProyeccionesSegurosInfraestructurasI): void {
    const esModificacion = !!proyeccionSeguroInfraestructura.idProyeccionSeguroInfraestructura;
    const solicitud = esModificacion
      ? this.proyeccionesSegurosInfraestructurasService.updateInfrastructureInsuranceProjection(proyeccionSeguroInfraestructura)
      : this.proyeccionesSegurosInfraestructurasService.addInfrastructureInsuranceProjection(proyeccionSeguroInfraestructura);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección de seguro de infraestructura.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de seguro de infraestructura ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección de seguro de infraestructura.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionSeguroInfraestructura(idProyeccionSeguroInfraestructura: number): void {
    this.proyeccionesSegurosInfraestructurasService.deleteInfrastructureInsuranceProjection(idProyeccionSeguroInfraestructura).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección de seguro de infraestructura.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección de seguro de infraestructura eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección de seguro de infraestructura.');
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
