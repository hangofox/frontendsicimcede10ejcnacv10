import { InfraestructurasI } from '../../../../digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../proyecciones-planes-anuales-adq-generales.interface';

//CAMPOS DE ProyeccionPlanAnualAdqInfraestDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_INFRAEST:
export interface ProyeccionesPlanesAnualesAdqInfraestI {
  idProyeccionPlanAnualAdqInfraest?: number;
  nombreProyeccionPlanAnualInfraest: String;
  infraestructuraDTO: InfraestructurasI;
  proyeccionPlanAnualAdqGeneralDTO: ProyeccionesPlanesAnualesAdqGeneralesI;
}

export interface ProyeccionesPlanesAnualesAdqInfraestMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
