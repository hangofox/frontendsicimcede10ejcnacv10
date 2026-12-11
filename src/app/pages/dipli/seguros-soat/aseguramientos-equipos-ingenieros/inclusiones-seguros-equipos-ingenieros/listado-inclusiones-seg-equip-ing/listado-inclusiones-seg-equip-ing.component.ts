import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { InclusionesSegurosEquiposIngenierosI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros.interface';
import { AseguramientosEquiposIngenierosI } from '../../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/aseguramientos-equipos-ingenieros.interface';
import { InclusionesSegurosEquiposIngenierosService } from '../../../../../../services/dipli/seguros-soat/aseguramientos-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros.service';
import { SpinnerService } from '../../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../../dipli.constantes';

import { AddUpdDelInclusionSegEquipIngComponent } from '../add-upd-del-inclusion-seg-equip-ing/add-upd-del-inclusion-seg-equip-ing.component';
import { VistaInclusionSegEquipIngComponent } from '../vista-inclusion-seg-equip-ing/vista-inclusion-seg-equip-ing.component';
import { SemaforoContadoresComponent } from '../../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//INCLUSIONES DE SEGUROS DE EL ASEGURAMIENTO DE EQUIPO DE INGENIEROS (TABLA_INCLUSIONES_SEGUROS_EQUIPOS_INGENIEROS). SE ABRE EN UN MODAL DESDE EL BOTÓN DEL LISTADO PADRE,
//IGUAL QUE EL HISTORIAL DE PROYECCIONES DE MUNICIONES ESPECIALES (ListadoHistProyeccMunicEspecComponent):
@Component({
  selector: 'app-listado-inclusiones-seg-equip-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelInclusionSegEquipIngComponent, VistaInclusionSegEquipIngComponent, SemaforoContadoresComponent],
  templateUrl: './listado-inclusiones-seg-equip-ing.component.html',
  styleUrl: './listado-inclusiones-seg-equip-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoInclusionesSegEquipIngComponent implements OnInit, OnChanges {

  //ASEGURAMIENTO DE EQUIPO DE INGENIEROS DUEÑO DEL LISTADO:
  @Input({ required: true }) aseguramientoEquipoIngeniero!: AseguramientosEquiposIngenierosI;

  //EL BACKEND FILTRA POR PALABRA CLAVE Y POR ASEGURAMIENTO DE EQUIPO DE INGENIEROS; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: InclusionesSegurosEquiposIngenierosI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  inclusionesSegurosEquiposIngenieros: InclusionesSegurosEquiposIngenierosI[] = [];
  totalRegistros = 0;

  inclusionesSegurosEquiposIngenierosForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  inclusionSeguroEquipoIngenieroSeleccionado: InclusionesSegurosEquiposIngenierosI | null = null;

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
    private inclusionesSegurosEquiposIngenierosService: InclusionesSegurosEquiposIngenierosService,
    private spinnerService: SpinnerService
  ) {
    this.inclusionesSegurosEquiposIngenierosForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    //SIN CATÁLOGOS QUE CARGAR.
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['aseguramientoEquipoIngeniero'] && this.aseguramientoEquipoIngeniero?.idAseguramientoEquipoIngeniero) {
      this.buscar();
    }
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE Y EL ASEGURAMIENTO DE EQUIPO DE INGENIEROS (DEL ÚLTIMO REGISTRADO AL PRIMERO):
  accionListar(): void {
    const palabraClave = (this.inclusionesSegurosEquiposIngenierosForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;
    const idAseguramientoEquipoIngeniero = Number(this.aseguramientoEquipoIngeniero.idAseguramientoEquipoIngeniero);

    this.inclusionesSegurosEquiposIngenierosService.findAllEngineerEquipmentInsuranceInclusions(undefined, keyword, idAseguramientoEquipoIngeniero, 'idInclusionSeguroEquipoIngeniero', 'DESC')
      .subscribe({
        next: (registros) => {
          //SOLO LOS REGISTROS DE EL ASEGURAMIENTO DE EQUIPO DE INGENIEROS DUEÑO DEL LISTADO:
          this.registrosFiltrados = (registros ?? []).filter(registro => Number(registro.aseguramientoEquipoIngenieroDTO?.idAseguramientoEquipoIngeniero) === idAseguramientoEquipoIngeniero);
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
    this.inclusionesSegurosEquiposIngenieros = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.inclusionesSegurosEquiposIngenierosForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', inclusionSeguroEquipoIngeniero: InclusionesSegurosEquiposIngenierosI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.inclusionSeguroEquipoIngenieroSeleccionado = inclusionSeguroEquipoIngeniero;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(inclusionSeguroEquipoIngeniero: InclusionesSegurosEquiposIngenierosI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.inclusionSeguroEquipoIngenieroSeleccionado = inclusionSeguroEquipoIngeniero;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.inclusionSeguroEquipoIngenieroSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.inclusionSeguroEquipoIngenieroSeleccionado = null;
  }

  //RECIBE LA INCLUSIÓN DE SEGURO NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarInclusionSeguroEquipoIngeniero(inclusionSeguroEquipoIngeniero: InclusionesSegurosEquiposIngenierosI): void {
    const esModificacion = !!inclusionSeguroEquipoIngeniero.idInclusionSeguroEquipoIngeniero;
    const solicitud = esModificacion
      ? this.inclusionesSegurosEquiposIngenierosService.updateEngineerEquipmentInsuranceInclusion(inclusionSeguroEquipoIngeniero)
      : this.inclusionesSegurosEquiposIngenierosService.addEngineerEquipmentInsuranceInclusion(inclusionSeguroEquipoIngeniero);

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
  eliminarInclusionSeguroEquipoIngeniero(idInclusionSeguroEquipoIngeniero: number): void {
    this.inclusionesSegurosEquiposIngenierosService.deleteEngineerEquipmentInsuranceInclusion(idInclusionSeguroEquipoIngeniero).subscribe({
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
