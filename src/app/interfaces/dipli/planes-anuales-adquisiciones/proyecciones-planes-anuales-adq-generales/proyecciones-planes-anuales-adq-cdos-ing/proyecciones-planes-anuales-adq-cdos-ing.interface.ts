import { DestinacionesMantenimientosCdosIngI } from '../../../destinaciones-mantenimientos-cdos-ing/destinaciones-mantenimientos-cdos-ing.interface';
import { InfraestructurasI } from '../../../../digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../proyecciones-planes-anuales-adq-generales.interface';

//CAMPOS DE ProyeccionPlanAnualAdqCdoIngDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_CDOS_ING:
export interface ProyeccionesPlanesAnualesAdqCdosIngI {
  idProyeccionPlanAnualAdqCdoIng?: number;
  nombreProyeccionPlanAnualAdqCdoIng: String;
  valorSolicitadoProyeccionPlanAnualAdqCdoIng: String;
  destinacionMantenimientoCdoIngDTO: DestinacionesMantenimientosCdosIngI;
  infraestructuraDTO: InfraestructurasI;
  proyeccionPlanAnualAdqGeneralDTO: ProyeccionesPlanesAnualesAdqGeneralesI;
}

export interface ProyeccionesPlanesAnualesAdqCdosIngMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
