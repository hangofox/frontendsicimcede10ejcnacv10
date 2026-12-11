import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.service';
import { ProyeccionesPlanesAnualesAdqCdosIngService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.service';
import { ProyeccionesPlanesAnualesAdqInfraestService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-infraest/proyecciones-planes-anuales-adq-infraest.service';
import { ProyeccionesPlanesAnualesAdqEquipFijIngService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-equip-fij-ing/proyecciones-planes-anuales-adq-equip-fij-ing.service';
import { ProyeccionesPlanesAnualesEquipSubsService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-equip-subs/proyecciones-planes-anuales-equip-subs.service';
import { ProyeccionesPlanesAnualesPozosService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-pozos/proyecciones-planes-anuales-pozos.service';
import { ProyeccionesPlanesAnualesAsegBienesService } from '../../../../../services/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-aseg-bienes/proyecciones-planes-anuales-aseg-bienes.service';
import { SpinnerService } from '../../../../../services/spinner/spinner.service';
import { formatearFechaDipli, formatearValorDipli } from '../../../dipli.constantes';

import { AddUpdDelProyPlAnAdqGeneralComponent } from '../add-upd-del-proy-pl-an-adq-general/add-upd-del-proy-pl-an-adq-general.component';
import { VistaProyPlAnAdqGeneralComponent } from '../vista-proy-pl-an-adq-general/vista-proy-pl-an-adq-general.component';
import { ListadoProyPlAnAdqCdosIngComponent } from '../proyecciones-planes-anuales-adq-cdos-ing/listado-proy-pl-an-adq-cdos-ing/listado-proy-pl-an-adq-cdos-ing.component';
import { ListadoProyPlAnAdqInfraestComponent } from '../proyecciones-planes-anuales-adq-infraest/listado-proy-pl-an-adq-infraest/listado-proy-pl-an-adq-infraest.component';
import { ListadoProyPlAnAdqEquipFijIngComponent } from '../proyecciones-planes-anuales-adq-equip-fij-ing/listado-proy-pl-an-adq-equip-fij-ing/listado-proy-pl-an-adq-equip-fij-ing.component';
import { ListadoProyPlAnEquipSubsComponent } from '../proyecciones-planes-anuales-equip-subs/listado-proy-pl-an-equip-subs/listado-proy-pl-an-equip-subs.component';
import { ListadoProyPlAnPozosComponent } from '../proyecciones-planes-anuales-pozos/listado-proy-pl-an-pozos/listado-proy-pl-an-pozos.component';
import { ListadoProyPlAnAsegBienesComponent } from '../proyecciones-planes-anuales-aseg-bienes/listado-proy-pl-an-aseg-bienes/listado-proy-pl-an-aseg-bienes.component';
import { SemaforoContadoresComponent } from '../../../../../shared/components/semaforo-contadores/semaforo-contadores.component';

//LISTADO DE PROYECCIONES GENERALES (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_GENERALES). MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent:
@Component({
  selector: 'app-listado-proy-pl-an-adq-generales',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AddUpdDelProyPlAnAdqGeneralComponent, VistaProyPlAnAdqGeneralComponent, SemaforoContadoresComponent, ListadoProyPlAnAdqCdosIngComponent, ListadoProyPlAnAdqInfraestComponent, ListadoProyPlAnAdqEquipFijIngComponent, ListadoProyPlAnEquipSubsComponent, ListadoProyPlAnPozosComponent, ListadoProyPlAnAsegBienesComponent],
  templateUrl: './listado-proy-pl-an-adq-generales.component.html',
  styleUrl: './listado-proy-pl-an-adq-generales.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListadoProyPlAnAdqGeneralesComponent implements OnInit {

  //EL BACKEND FILTRA POR PALABRA CLAVE; LA PÁGINA SE RECORTA EN EL CLIENTE SOBRE ESE RESULTADO:
  private registrosFiltrados: ProyeccionesPlanesAnualesAdqGeneralesI[] = [];

  //PÁGINA ACTUAL QUE SE MUESTRA EN LA TABLA:
  proyeccionesPlanesAnualesAdqGenerales: ProyeccionesPlanesAnualesAdqGeneralesI[] = [];
  totalRegistros = 0;

  //CANTIDAD DE PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadProyPlAnAdqCdosIngPorRegistro: Map<number, number> | null = null;
  //CANTIDAD DE PROYECCIONES DE INFRAESTRUCTURAS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadProyPlAnAdqInfraestPorRegistro: Map<number, number> | null = null;
  //CANTIDAD DE PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadProyPlAnAdqEquipFijIngPorRegistro: Map<number, number> | null = null;
  //CANTIDAD DE PROYECCIONES DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadProyPlAnEquipSubsPorRegistro: Map<number, number> | null = null;
  //CANTIDAD DE PROYECCIONES DE POZOS DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadProyPlAnPozosPorRegistro: Map<number, number> | null = null;
  //CANTIDAD DE PROYECCIONES DE ASEGURAMIENTOS DE BIENES DE CADA REGISTRO (POR ID); null MIENTRAS SE CUENTAN:
  cantidadProyPlAnAsegBienesPorRegistro: Map<number, number> | null = null;

  proyeccionesPlanesAnualesAdqGeneralesForm: FormGroup;

  //PAGINACIÓN:
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  //ESTADO DE MODALES:
  modalAddUpdDelVisible = false;
  modalVistaVisible = false;
  modalProyPlAnAdqCdosIngVisible = false;
  modalProyPlAnAdqInfraestVisible = false;
  modalProyPlAnAdqEquipFijIngVisible = false;
  modalProyPlAnEquipSubsVisible = false;
  modalProyPlAnPozosVisible = false;
  modalProyPlAnAsegBienesVisible = false;
  modalModo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  proyeccionPlanAnualAdqGeneralSeleccionado: ProyeccionesPlanesAnualesAdqGeneralesI | null = null;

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
    private proyeccionesPlanesAnualesAdqGeneralesService: ProyeccionesPlanesAnualesAdqGeneralesService,
    private proyeccionesPlanesAnualesAdqCdosIngService: ProyeccionesPlanesAnualesAdqCdosIngService,
    private proyeccionesPlanesAnualesAdqInfraestService: ProyeccionesPlanesAnualesAdqInfraestService,
    private proyeccionesPlanesAnualesAdqEquipFijIngService: ProyeccionesPlanesAnualesAdqEquipFijIngService,
    private proyeccionesPlanesAnualesEquipSubsService: ProyeccionesPlanesAnualesEquipSubsService,
    private proyeccionesPlanesAnualesPozosService: ProyeccionesPlanesAnualesPozosService,
    private proyeccionesPlanesAnualesAsegBienesService: ProyeccionesPlanesAnualesAsegBienesService,
    private spinnerService: SpinnerService
  ) {
    this.proyeccionesPlanesAnualesAdqGeneralesForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.cargarCantidadProyPlAnAdqCdosIng();
    this.cargarCantidadProyPlAnAdqInfraest();
    this.cargarCantidadProyPlAnAdqEquipFijIng();
    this.cargarCantidadProyPlAnEquipSubs();
    this.cargarCantidadProyPlAnPozos();
    this.cargarCantidadProyPlAnAsegBienes();
    this.accionListar();
  }

  //CARGA PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadProyPlAnAdqCdosIng(): void {
    this.cantidadProyPlAnAdqCdosIngPorRegistro = null;
    this.proyeccionesPlanesAnualesAdqCdosIngService.findAllEngineerCommandAnnualProcurementPlanProjections().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionPlanAnualAdqGeneral = registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral;
          if (idProyeccionPlanAnualAdqGeneral !== undefined) cantidades.set(idProyeccionPlanAnualAdqGeneral, (cantidades.get(idProyeccionPlanAnualAdqGeneral) ?? 0) + 1);
        });
        this.cantidadProyPlAnAdqCdosIngPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS: ', err)
    });
  }

  //CANTIDAD DE PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadProyPlAnAdqCdosIng(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): number | null {
    if (!this.cantidadProyPlAnAdqCdosIngPorRegistro) return null;
    return this.cantidadProyPlAnAdqCdosIngPorRegistro.get(proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral ?? -1) ?? 0;
  }

  //ABRE PROYECCIONES DE MANTENIMIENTOS DE COMANDOS DE INGENIEROS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalProyPlAnAdqCdosIng(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalProyPlAnAdqCdosIngVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalProyPlAnAdqCdosIng(): void {
    this.modalProyPlAnAdqCdosIngVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
    this.cargarCantidadProyPlAnAdqCdosIng();
  }

  //CARGA PROYECCIONES DE INFRAESTRUCTURAS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadProyPlAnAdqInfraest(): void {
    this.cantidadProyPlAnAdqInfraestPorRegistro = null;
    this.proyeccionesPlanesAnualesAdqInfraestService.findAllInfrastructureAnnualProcurementPlanProjections().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionPlanAnualAdqGeneral = registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral;
          if (idProyeccionPlanAnualAdqGeneral !== undefined) cantidades.set(idProyeccionPlanAnualAdqGeneral, (cantidades.get(idProyeccionPlanAnualAdqGeneral) ?? 0) + 1);
        });
        this.cantidadProyPlAnAdqInfraestPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR PROYECCIONES DE INFRAESTRUCTURAS: ', err)
    });
  }

  //CANTIDAD DE PROYECCIONES DE INFRAESTRUCTURAS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadProyPlAnAdqInfraest(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): number | null {
    if (!this.cantidadProyPlAnAdqInfraestPorRegistro) return null;
    return this.cantidadProyPlAnAdqInfraestPorRegistro.get(proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral ?? -1) ?? 0;
  }

  //ABRE PROYECCIONES DE INFRAESTRUCTURAS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalProyPlAnAdqInfraest(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalProyPlAnAdqInfraestVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalProyPlAnAdqInfraest(): void {
    this.modalProyPlAnAdqInfraestVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
    this.cargarCantidadProyPlAnAdqInfraest();
  }

  //CARGA PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadProyPlAnAdqEquipFijIng(): void {
    this.cantidadProyPlAnAdqEquipFijIngPorRegistro = null;
    this.proyeccionesPlanesAnualesAdqEquipFijIngService.findAllFixedEngineerEquipmentAnnualProcurementPlanProjections().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionPlanAnualAdqGeneral = registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral;
          if (idProyeccionPlanAnualAdqGeneral !== undefined) cantidades.set(idProyeccionPlanAnualAdqGeneral, (cantidades.get(idProyeccionPlanAnualAdqGeneral) ?? 0) + 1);
        });
        this.cantidadProyPlAnAdqEquipFijIngPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS: ', err)
    });
  }

  //CANTIDAD DE PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadProyPlAnAdqEquipFijIng(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): number | null {
    if (!this.cantidadProyPlAnAdqEquipFijIngPorRegistro) return null;
    return this.cantidadProyPlAnAdqEquipFijIngPorRegistro.get(proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral ?? -1) ?? 0;
  }

  //ABRE PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalProyPlAnAdqEquipFijIng(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalProyPlAnAdqEquipFijIngVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalProyPlAnAdqEquipFijIng(): void {
    this.modalProyPlAnAdqEquipFijIngVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
    this.cargarCantidadProyPlAnAdqEquipFijIng();
  }

  //CARGA PROYECCIONES DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadProyPlAnEquipSubs(): void {
    this.cantidadProyPlAnEquipSubsPorRegistro = null;
    this.proyeccionesPlanesAnualesEquipSubsService.findAllEngineerEquipmentGoodsAndServicesAnnualPlanProjections().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionPlanAnualAdqGeneral = registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral;
          if (idProyeccionPlanAnualAdqGeneral !== undefined) cantidades.set(idProyeccionPlanAnualAdqGeneral, (cantidades.get(idProyeccionPlanAnualAdqGeneral) ?? 0) + 1);
        });
        this.cantidadProyPlAnEquipSubsPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR PROYECCIONES DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS: ', err)
    });
  }

  //CANTIDAD DE PROYECCIONES DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadProyPlAnEquipSubs(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): number | null {
    if (!this.cantidadProyPlAnEquipSubsPorRegistro) return null;
    return this.cantidadProyPlAnEquipSubsPorRegistro.get(proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral ?? -1) ?? 0;
  }

  //ABRE PROYECCIONES DE BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalProyPlAnEquipSubs(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalProyPlAnEquipSubsVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalProyPlAnEquipSubs(): void {
    this.modalProyPlAnEquipSubsVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
    this.cargarCantidadProyPlAnEquipSubs();
  }

  //CARGA PROYECCIONES DE POZOS Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadProyPlAnPozos(): void {
    this.cantidadProyPlAnPozosPorRegistro = null;
    this.proyeccionesPlanesAnualesPozosService.findAllWellAnnualPlanProjections().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionPlanAnualAdqGeneral = registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral;
          if (idProyeccionPlanAnualAdqGeneral !== undefined) cantidades.set(idProyeccionPlanAnualAdqGeneral, (cantidades.get(idProyeccionPlanAnualAdqGeneral) ?? 0) + 1);
        });
        this.cantidadProyPlAnPozosPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR PROYECCIONES DE POZOS: ', err)
    });
  }

  //CANTIDAD DE PROYECCIONES DE POZOS DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadProyPlAnPozos(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): number | null {
    if (!this.cantidadProyPlAnPozosPorRegistro) return null;
    return this.cantidadProyPlAnPozosPorRegistro.get(proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral ?? -1) ?? 0;
  }

  //ABRE PROYECCIONES DE POZOS DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalProyPlAnPozos(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalProyPlAnPozosVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalProyPlAnPozos(): void {
    this.modalProyPlAnPozosVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
    this.cargarCantidadProyPlAnPozos();
  }

  //CARGA PROYECCIONES DE ASEGURAMIENTOS DE BIENES Y CUENTA LOS DE CADA REGISTRO (SE TRAEN UNA SOLA VEZ Y SE INDEXAN EN MEMORIA PARA NO CONSULTAR UNA VEZ
  //POR FILA — MISMO PATRÓN QUE ListadoMunicionesEspecialesComponent):
  private cargarCantidadProyPlAnAsegBienes(): void {
    this.cantidadProyPlAnAsegBienesPorRegistro = null;
    this.proyeccionesPlanesAnualesAsegBienesService.findAllAssetInsuranceAnnualPlanProjections().subscribe({
      next: registros => {
        const cantidades = new Map<number, number>();
        (registros ?? []).forEach(registro => {
          const idProyeccionPlanAnualAdqGeneral = registro.proyeccionPlanAnualAdqGeneralDTO?.idProyeccionPlanAnualAdqGeneral;
          if (idProyeccionPlanAnualAdqGeneral !== undefined) cantidades.set(idProyeccionPlanAnualAdqGeneral, (cantidades.get(idProyeccionPlanAnualAdqGeneral) ?? 0) + 1);
        });
        this.cantidadProyPlAnAsegBienesPorRegistro = cantidades;
        this.changeDetectorRef.markForCheck();
      },
      error: err => console.error('ERROR AL CONTAR PROYECCIONES DE ASEGURAMIENTOS DE BIENES: ', err)
    });
  }

  //CANTIDAD DE PROYECCIONES DE ASEGURAMIENTOS DE BIENES DEL REGISTRO: null MIENTRAS SE CUENTAN ("..."), 0 SI NO TIENE ("NO"):
  cantidadProyPlAnAsegBienes(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): number | null {
    if (!this.cantidadProyPlAnAsegBienesPorRegistro) return null;
    return this.cantidadProyPlAnAsegBienesPorRegistro.get(proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral ?? -1) ?? 0;
  }

  //ABRE PROYECCIONES DE ASEGURAMIENTOS DE BIENES DEL REGISTRO SELECCIONADO (TABLA HIJA: SU ACCESO VA EN ESTE BOTÓN DEL LISTADO PADRE):
  abrirModalProyPlAnAsegBienes(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalProyPlAnAsegBienesVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  //AL CERRAR SE VUELVEN A CONTAR, PORQUE DENTRO SE PUDIERON CREAR O ELIMINAR REGISTROS:
  cerrarModalProyPlAnAsegBienes(): void {
    this.modalProyPlAnAsegBienesVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
    this.cargarCantidadProyPlAnAsegBienes();
  }

  //RESETEA LA PÁGINA Y VUELVE A CONSULTAR EL BACKEND CON LA PALABRA CLAVE:
  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA EL BACKEND CON LA PALABRA CLAVE (EN EL ORDEN EN QUE SE REGISTRARON):
  accionListar(): void {
    const palabraClave = (this.proyeccionesPlanesAnualesAdqGeneralesForm.value.ctextPalabraClave || '').trim().toUpperCase();
    const keyword: string | undefined = palabraClave || undefined;

    this.proyeccionesPlanesAnualesAdqGeneralesService.findAllGeneralAnnualProcurementPlanProjections(undefined, keyword, 'idProyeccionPlanAnualAdqGeneral', 'ASC')
      .subscribe({
        next: (registros) => {
          this.registrosFiltrados = registros ?? [];
          this.recortarPagina();
        },
        error: (err) => {
          console.error('ERROR AL LISTAR PROYECCIONES GENERALES: ', err);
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
    this.proyeccionesPlanesAnualesAdqGenerales = this.registrosFiltrados.slice(inicio, inicio + this.tandaNumeroRegistrosporPagina);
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
    this.tandaNumeroRegistrosporPagina = Number(this.proyeccionesPlanesAnualesAdqGeneralesForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.paginaActual = 0;
    this.recortarPagina();
  }

  //ABRE EL MODAL DE CREAR / MODIFICAR / ELIMINAR, MOSTRANDO PRIMERO EL SPINNER GLOBAL:
  abrirModalAddUpdDel(modo: 'guardar' | 'modificar' | 'eliminar', proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI | null = null): void {
    this.spinnerService.showBeforeOpening(() => {
      this.modalModo = modo;
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalAddUpdDelVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  abrirModalVista(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    this.spinnerService.showBeforeOpening(() => {
      this.proyeccionPlanAnualAdqGeneralSeleccionado = proyeccionPlanAnualAdqGeneral;
      this.modalVistaVisible = true;
      this.changeDetectorRef.markForCheck();
    });
  }

  cerrarModalAddUpdDel(): void {
    this.modalAddUpdDelVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
  }

  cerrarModalVista(): void {
    this.modalVistaVisible = false;
    this.proyeccionPlanAnualAdqGeneralSeleccionado = null;
  }

  //RECIBE LA PROYECCIÓN GENERAL NUEVA O MODIFICADA DESDE EL MODAL Y LA ENVÍA AL BACKEND (POST SI ES NUEVA, PUT SI YA TIENE ID).
  //SI EL BACKEND RESPONDE banderaexito = false (EJ. REGISTRO REPETIDO) SE MUESTRA SU MENSAJE Y EL MODAL QUEDA ABIERTO:
  guardarProyeccionPlanAnualAdqGeneral(proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI): void {
    const esModificacion = !!proyeccionPlanAnualAdqGeneral.idProyeccionPlanAnualAdqGeneral;
    const solicitud = esModificacion
      ? this.proyeccionesPlanesAnualesAdqGeneralesService.updateGeneralAnnualProcurementPlanProjection(proyeccionPlanAnualAdqGeneral)
      : this.proyeccionesPlanesAnualesAdqGeneralesService.addGeneralAnnualProcurementPlanProjection(proyeccionPlanAnualAdqGeneral);

    solicitud.subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible guardar la proyección general.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección general ' + (esModificacion ? 'modificada' : 'creada') + ' correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL GUARDAR PROYECCIÓN GENERAL: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al guardar la proyección general.');
      }
    });
  }

  //RECIBE EL ID DE LA PROYECCIÓN GENERAL A ELIMINAR Y LO ENVÍA AL BACKEND:
  eliminarProyeccionPlanAnualAdqGeneral(idProyeccionPlanAnualAdqGeneral: number): void {
    this.proyeccionesPlanesAnualesAdqGeneralesService.deleteGeneralAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqGeneral).subscribe({
      next: (respuesta) => {
        if (respuesta.banderaexito === false) {
          this.mostrarToast('error', respuesta.mensaje || 'No fue posible eliminar la proyección general.');
          return;
        }
        this.mostrarToast('exito', respuesta.mensaje || 'Proyección general eliminada correctamente.');
        this.accionListar();
        this.cerrarModalAddUpdDel();
      },
      error: (err) => {
        console.error('ERROR AL ELIMINAR PROYECCIÓN GENERAL: ', err);
        this.mostrarToast('error', err.error?.mensaje || 'Error al eliminar la proyección general.');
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
