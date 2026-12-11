import { TiposMantenimientosPozosI } from '../../../tipos-mantenimientos-pozos/tipos-mantenimientos-pozos.interface';
import { InfraestructurasI } from '../../../../digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../proyecciones-planes-anuales-adq-generales.interface';

//CAMPOS DE ProyeccionPlanAnualPozoDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_POZOS:
export interface ProyeccionesPlanesAnualesPozosI {
  idProyeccionPlanAnualPozo?: number;
  nombreProyeccionPlanAnualPozo: String;
  nombreYNumeroRubroProyeccionPlanAnualPozo: String;
  valorSolicitadoProyeccionPlanAnualPozo: String;
  nombreBienOServicioProyeccionPlanAnualPozo: String;
  tipoMantenimientoPozoDTO: TiposMantenimientosPozosI;
  nombreArchivoDocumentoAnexoCotizProyPlAnPozo: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  infraestructuraDTO: InfraestructurasI;
  proyeccionPlanAnualAdqGeneralDTO: ProyeccionesPlanesAnualesAdqGeneralesI;
}

export interface ProyeccionesPlanesAnualesPozosMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
