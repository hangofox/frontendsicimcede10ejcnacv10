import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ContratosProyeccionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras.interface';
import { ProyeccionesSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { TiposContratosSegurosInfraestructurasI } from '../../../../../../interfaces/dipli/tipos-contratos-seguros-infraestructuras/tipos-contratos-seguros-infraestructuras.interface';
import { TiposResponsabilidadesContractualesI } from '../../../../../../interfaces/dipli/tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.interface';
import { ContratosProyeccionesSegurosInfraestructurasService } from '../../../../../../services/dipli/seguros-soat/proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras.service';
import { TiposContratosSegurosInfraestructurasService } from '../../../../../../services/dipli/tipos-contratos-seguros-infraestructuras/tipos-contratos-seguros-infraestructuras.service';
import { TiposResponsabilidadesContractualesService } from '../../../../../../services/dipli/tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelContratoProySegInfraestComponent } from '../add-upd-del-contrato-proy-seg-infraest/add-upd-del-contrato-proy-seg-infraest.component';
import { VistaContratoProySegInfraestComponent } from '../vista-contrato-proy-seg-infraest/vista-contrato-proy-seg-infraest.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//CONTRATOS DE SEGUROS DE LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA (TABLA_CONTRATOS_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-contratos-proy-seg-infraest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelContratoProySegInfraestComponent, VistaContratoProySegInfraestComponent, SemaforoContadoresComponent],
  templateUrl: './listado-contratos-proy-seg-infraest.component.html',
  styleUrl: './listado-contratos-proy-seg-infraest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoContratosProySegInfraestComponent implements OnInit, OnChanges {

  //PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA DUEÑA DEL LISTADO:
  @Input({ required: true }) proyeccionSeguroInfraestructura!: ProyeccionesSegurosInfraestructurasI;

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  tiposContratosSegurosInfraestructuras: TiposContratosSegurosInfraestructurasI[] = [];
  tiposResponsabilidadesContractuales: TiposResponsabilidadesContractualesI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ContratosProyeccionesSegurosInfraestructurasI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  contratosProyeccionesSegurosInfraestructuras: ContratosProyeccionesSegurosInfraestructurasI[] = [];
  totalRegistros = 0;

  contratosProyeccionesSegurosInfraestructurasForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  contratoProyeccionSeguroInfraestructuraSeleccionado: ContratosProyeccionesSegurosInfraestructurasI | null = null;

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
    private contratosProyeccionesSegurosInfraestructurasService: ContratosProyeccionesSegurosInfraestructurasService,
    private tiposContratosSegurosInfraestructurasService: TiposContratosSegurosInfraestructurasService,
    private tiposResponsabilidadesContractualesService: TiposResponsabilidadesContractualesService,
    private spinnerService: SpinnerService
  ) {
    this.contratosProyeccionesSegurosInfraestructurasForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarTiposContratosSegurosInfraestructuras();
    this.cargarTiposResponsabilidadesContractuales();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proyeccionSeguroInfraestructura'] && this.proyeccionSeguroInfraestructura?.idProyeccionSeguroInfraestructura) {
      this.buscar();
    }
  }

  //CARGA EL CATÁLOGO DE TIPOS DE CONTRATOS DE SEGUROS DE INFRAESTRUCTURAS DESDE EL BACKEND:
  private cargarTiposContratosSegurosInfraestructuras(): void {
    this.tiposContratosSegurosInfraestructurasService.findAllTypesOfInfrastructureInsuranceContracts(undefined, undefined, 'nombreTipoContratoSeguroInfraestructura', 'ASC')
      .subscribe({
        next: (tiposContratosSegurosInfraestructuras) => {
          this.tiposContratosSegurosInfraestructuras = tiposContratosSegurosInfraestructuras;
          this.changeDetectorRef.markForCheck();
        },
        error: (err) => console.error('ERROR AL CARGAR TIPOS DE CONTRATOS DE SEGUROS DE INFRAESTRUCTURAS: ', err)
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

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.contratosProyeccionesSegurosInfraestructurasForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idProyeccionSeguroInfraestructura = Number(this.proyeccionSeguroInfraestructura.idProyeccionSeguroInfraestructura);

    this.contratosProyeccionesSegurosInfraestructurasService.findAllInfrastructureInsuranceProjectionContracts(undefined, keyword, idProyeccionSeguroInfraestructura, 'idContratoProyeccionSeguroInfraestructura', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE LA PROYECCIÓN DE SEGURO DE INFRAESTRUCTURA DUEÑA DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.proyeccionSeguroInfraestructuraDTO?.idProyeccionSeguroInfraestructura) === idProyeccionSeguroInfraestructura);
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR CONTRATOS DE SEGUROS: ', err);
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
    this.contratosProyeccionesSegurosInfraestructuras = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.contratosProyeccionesSegurosInfraestructurasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', contratoProyeccionSeguroInfraestructura: ContratosProyeccionesSegurosInfraestructurasI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.contratoProyeccionSeguroInfraestructuraSeleccionado = contratoProyeccionSeguroInfraestructura;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(contratoProyeccionSeguroInfraestructura: ContratosProyeccionesSegurosInfraestructurasI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.contratoProyeccionSeguroInfraestructuraSeleccionado = contratoProyeccionSeguroInfraestructura;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.contratoProyeccionSeguroInfraestructuraSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.contratoProyeccionSeguroInfraestructuraSeleccionado = null;
  }

  //RECIBE EL CONTRATO DE SEGURO NUEVO O MODIFICADO DESDE EL MODAL Y LO ENVÍA AL BACKEND (POST SI ES NUEVO, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarContratoProyeccionSeguroInfraestructura(contratoProyeccionSeguroInfraestructura: ContratosProyeccionesSegurosInfraestructurasI): void {
    const esModificacion = !!contratoProyeccionSeguroInfraestructura.idContratoProyeccionSeguroInfraestructura;
    const solicitud = esModificacion
      ? this.contratosProyeccionesSegurosInfraestructurasService.updateInfrastructureInsuranceProjectionContract(contratoProyeccionSeguroInfraestructura)
      : this.contratosProyeccionesSegurosInfraestructurasService.addInfrastructureInsuranceProjectionContract(contratoProyeccionSeguroInfraestructura);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar el contrato de seguro.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Contrato de seguro ' + (esModificacion ? 'modificado' : 'creado') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR CONTRATO DE SEGURO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar el contrato de seguro.');
      }
    });
  }

  //RECIBE EL ID DEL CONTRATO DE SEGURO A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarContratoProyeccionSeguroInfraestructura(idContratoProyeccionSeguroInfraestructura: number): void {
    this.contratosProyeccionesSegurosInfraestructurasService.deleteInfrastructureInsuranceProjectionContract(idContratoProyeccionSeguroInfraestructura).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar el contrato de seguro.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Contrato de seguro eliminado correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR CONTRATO DE SEGURO: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar el contrato de seguro.');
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
