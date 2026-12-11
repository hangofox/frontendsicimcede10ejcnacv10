import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { AseguramientosEquiposIngenierosI } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/aseguramientos-equipos-ingenieros.interface';
import { AseguradorasI } from '../../../../../interfaces/seguros/seguros.interface';
import { AseguramientosEquiposIngenierosService } from '../../../../../services/dipli/seguros-soat/aseguramientos-equipos-ingenieros/aseguramientos-equipos-ingenieros.service';
import { AseguradorasService } from '../../../../../services/seguros/aseguradoras/aseguradoras.service';
import { InclusionesSegurosEquiposIngenierosService } from '../../../../../services/dipli/seguros-soat/aseguramientos-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelAseguramientoEquipoIngenieroComponent } from '../add-upd-del-aseguramiento-equipo-ingeniero/add-upd-del-aseguramiento-equipo-ingeniero.component';
import { VistaAseguramientoEquipoIngenieroComponent } from '../vista-aseguramiento-equipo-ingeniero/vista-aseguramiento-equipo-ingeniero.component';
import { ListadoInclusionesSegEquipIngComponent } from '../inclusiones-seguros-equipos-ingenieros/listado-inclusiones-seg-equip-ing/listado-inclusiones-seg-equip-ing.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE ASEGURAMIENTOS DE EQUIPOS DE INGENIEROS (TABLA_ASEGURAMIENTOS_EQUIPOS_INGENIEROS). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-aseguramientos-equipos-ingenieros',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelAseguramientoEquipoIngenieroComponent, VistaAseguramientoEquipoIngenieroComponent, SemaforoContadoresComponent, ListadoInclusionesSegEquipIngComponent],
  templateUrl: './listado-aseguramientos-equipos-ingenieros.component.html',
  styleUrl: './listado-aseguramientos-equipos-ingenieros.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoAseguramientosEquiposIngenierosComponent implements OnInit {

  //CATÁLOGOS CARGADOS DESDE EL BACKEND (COMBOS DEL FORMULARIO):
  aseguradoras: AseguradorasI[] = [];

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: AseguramientosEquiposIngenierosI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  aseguramientosEquiposIngenieros: AseguramientosEquiposIngenierosI[] = [];
  totalRegistros = 0;

  //CANTIDAD DE INCLUSIONES DE SEGUROS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadInclusionesSegEquipIngPorRegistro: Map<number, number> | null = null;

  aseguramientosEquiposIngenierosForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalInclusionesSegEquipIngVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  aseguramientoEquipoIngenieroSeleccionado: AseguramientosEquiposIngenierosI | null = null;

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
    private aseguramientosEquiposIngenierosService: AseguramientosEquiposIngenierosService,
    private aseguradorasService: AseguradorasService,
    private inclusionesSegurosEquiposIngenierosService: InclusionesSegurosEquiposIngenierosService,
    private spinnerService: SpinnerService
  ) {
    this.aseguramientosEquiposIngenierosForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarAseguradoras();
    this.cargarCantidadInclusionesSegEquipIng();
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

  //CARGA INCLUSIONES DE SEGUROS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadInclusionesSegEquipIng(): void {
    this.cantidadInclusionesSegEquipIngPorRegistro = null;
    this.inclusionesSegurosEquiposIngenierosService.findAllEngineerEquipmentInsuranceInclusions().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idAseguramientoEquipoIngeniero = registro.aseguramientoEquipoIngenieroDTO?.idAseguramientoEquipoIngeniero;
          if (idAseguramientoEquipoIngeniero !== undefined) cantidades.set(idAseguramientoEquipoIngeniero, (cantidades.get(idAseguramientoEquipoIngeniero) ?? 0) + 1);
        });
        this.cantidadInclusionesSegEquipIngPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR INCLUSIONES DE SEGUROS: ', err)
    });
  }

  //CANTIDAD DE INCLUSIONES DE SEGUROS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadInclusionesSegEquipIng(aseguramientoEquipoIngeniero: AseguramientosEquiposIngenierosI): number | null {
    if (!this.cantidadInclusionesSegEquipIngPorRegistro) return null;
    return this.cantidadInclusionesSegEquipIngPorRegistro.get(aseguramientoEquipoIngeniero.idAseguramientoEquipoIngeniero ?? -1) ?? 0;
  }

  //ABRE INCLUSIONES DE SEGUROS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalInclusionesSegEquipIng(aseguramientoEquipoIngeniero: AseguramientosEquiposIngenierosI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.aseguramientoEquipoIngenieroSeleccionado = aseguramientoEquipoIngeniero;
      this.modalInclusionesSegEquipIngVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalInclusionesSegEquipIng(): void {
    this.modalInclusionesSegEquipIngVisible = false;
    this.aseguramientoEquipoIngenieroSeleccionado = null;
    this.cargarCantidadInclusionesSegEquipIng();
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.aseguramientosEquiposIngenierosForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.aseguramientosEquiposIngenierosService.findAllEngineerEquipmentInsurances(undefined, keyword, 'idAseguramientoEquipoIngeniero', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR ASEGURAMIENTOS DE EQUIPOS DE INGENIEROS: ', err);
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
    this.aseguramientosEquiposIngenieros = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.aseguramientosEquiposIngenierosForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', aseguramientoEquipoIngeniero: AseguramientosEquiposIngenierosI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.aseguramientoEquipoIngenieroSeleccionado = aseguramientoEquipoIngeniero;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(aseguramientoEquipoIngeniero: AseguramientosEquiposIngenierosI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.aseguramientoEquipoIngenieroSeleccionado = aseguramientoEquipoIngeniero;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.aseguramientoEquipoIngenieroSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.aseguramientoEquipoIngenieroSeleccionado = null;
  }

  //RECIBE EL ASEGURAMIENTO DE EQUIPO DE INGENIEROS NUEVO O MODIFICADO DESDE EL MODAL Y LO ENVÍA AL BACKEND (POST SI ES NUEVO, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarAseguramientoEquipoIngeniero(aseguramientoEquipoIngeniero: AseguramientosEquiposIngenierosI): void {
    const esModificacion = !!aseguramientoEquipoIngeniero.idAseguramientoEquipoIngeniero;
    const solicitud = esModificacion
      ? this.aseguramientosEquiposIngenierosService.updateEngineerEquipmentInsurance(aseguramientoEquipoIngeniero)
      : this.aseguramientosEquiposIngenierosService.addEngineerEquipmentInsurance(aseguramientoEquipoIngeniero);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar el aseguramiento de equipo de ingenieros.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Aseguramiento de equipo de ingenieros ' + (esModificacion ? 'modificado' : 'creado') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR ASEGURAMIENTO DE EQUIPO DE INGENIEROS: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar el aseguramiento de equipo de ingenieros.');
      }
    });
  }

  //RECIBE EL ID DEL ASEGURAMIENTO DE EQUIPO DE INGENIEROS A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarAseguramientoEquipoIngeniero(idAseguramientoEquipoIngeniero: number): void {
    this.aseguramientosEquiposIngenierosService.deleteEngineerEquipmentInsurance(idAseguramientoEquipoIngeniero).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar el aseguramiento de equipo de ingenieros.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Aseguramiento de equipo de ingenieros eliminado correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR ASEGURAMIENTO DE EQUIPO DE INGENIEROS: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar el aseguramiento de equipo de ingenieros.');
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
