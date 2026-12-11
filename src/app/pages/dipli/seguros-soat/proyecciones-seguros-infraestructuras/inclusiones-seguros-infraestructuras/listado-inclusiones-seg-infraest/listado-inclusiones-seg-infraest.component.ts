import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { InclusionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/inclusiones-seguros-infraestructuras/inclusiones-seguros-infraestructuras.interface';
import { ProyeccionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { InclusionesSegurosInfraestructurasService } from '../../../../../../services/dipli/seguros-soat/proyecciones-seguros-infraestructuras/inclusiones-seguros-infraestructuras/inclusiones-seguros-infraestructuras.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelInclusionSegInfraestComponent } from '../add-upd-del-inclusion-seg-infraest/add-upd-del-inclusion-seg-infraest.component';
import { VistaInclusionSegInfraestComponent } from '../vista-inclusion-seg-infraest/vista-inclusion-seg-infraest.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//INCLUSIONES DE SEGUROS DE LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA (TABLA_INCLUSIONES_SEGUROS_INFRAESTRUCTURAS). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-inclusiones-seg-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelInclusionSegInfraestComponent, VistaInclusionSegInfraestComponent, SemaforoContadoresComponent],
  templateUrl: './listado-inclusiones-seg-infraest.component.html',
  styleUrl: './listado-inclusiones-seg-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoInclusionesSegInfraestComponent implements OnInit, OnChanges {

  //PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionSeguroInfraestructura!: ProyeccionesSegurosInfraestructurasI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: InclusionesSegurosInfraestructurasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  inclusionesSegurosInfraestructuras: InclusionesSegurosInfraestructurasI[] = [];
  totalRegistros = 0;

  inclusionesSegurosInfraestructurasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  inclusionSeguroInfraestructuraSeleccionado: InclusionesSegurosInfraestructurasI | null = null;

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
    private inclusionesSegurosInfraestructurasService: InclusionesSegurosInfraestructurasService,
    private spinnerService: SpinnerService
  ) {
    this.inclusionesSegurosInfraestructurasForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    //SIN CATÁLOGOS QUE CARGAR.
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proyeccionSeguroInfraestructura'] && this.proyeccionSeguroInfraestructura?.idProyeccionSeguroInfraestructura) {
      this.buscar();
    }
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.inclusionesSegurosInfraestructurasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionSeguroInfraestructura = Number(this.proyeccionSeguroInfraestructura.idProyeccionSeguroInfraestructura);

    this.inclusionesSegurosInfraestructurasService.findAllInfrastructureInsuranceInclusions(undefined, keyword, idProyeccionSeguroInfraestructura, 'idInclusionSeguroInfraestructura', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionSeguroInfraestructuraDTO?.idProyeccionSeguroInfraestructura) === idProyeccionSeguroInfraestructura);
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
    this.inclusionesSegurosInfraestructuras = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.inclusionesSegurosInfraestructurasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', inclusionSeguroInfraestructura: InclusionesSegurosInfraestructurasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.inclusionSeguroInfraestructuraSeleccionado = inclusionSeguroInfraestructura;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(inclusionSeguroInfraestructura: InclusionesSegurosInfraestructurasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.inclusionSeguroInfraestructuraSeleccionado = inclusionSeguroInfraestructura;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.inclusionSeguroInfraestructuraSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.inclusionSeguroInfraestructuraSeleccionado = null;
  }

  //RECIBE LA INCLUSIÓN DE SEGURO NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarInclusionSeguroInfraestructura(inclusionSeguroInfraestructura: InclusionesSegurosInfraestructurasI): void {
    const esModificacion = !!inclusionSeguroInfraestructura.idInclusionSeguroInfraestructura;
    const solicitud = esModificacion
      ? this.inclusionesSegurosInfraestructurasService.updateInfrastructureInsuranceInclusion(inclusionSeguroInfraestructura)
      : this.inclusionesSegurosInfraestructurasService.addInfrastructureInsuranceInclusion(inclusionSeguroInfraestructura);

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
  eliminarInclusionSeguroInfraestructura(idInclusionSeguroInfraestructura: number): void {
    this.inclusionesSegurosInfraestructurasService.deleteInfrastructureInsuranceInclusion(idInclusionSeguroInfraestructura).subscribe({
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
