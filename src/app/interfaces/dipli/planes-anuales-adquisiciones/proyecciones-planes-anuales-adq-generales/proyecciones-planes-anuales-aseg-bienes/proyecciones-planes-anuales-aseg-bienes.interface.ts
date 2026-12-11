import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../proyecciones-planes-anuales-adq-generales.interface';

//CAMPOS DE ProyeccionPlanAnualAsegBienDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_ASEG_BIENES:
export interface ProyeccionesPlanesAnualesAsegBienesI {
  idProyeccionPlanAnualAsegBien?: number;
  nombreProyeccionPlanAnualAsegBien: String;
  proyeccionPlanAnualAdqGeneralDTO: ProyeccionesPlanesAnualesAdqGeneralesI;
}

export interface ProyeccionesPlanesAnualesAsegBienesMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
