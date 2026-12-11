import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../proyecciones-planes-anuales-adq-generales.interface';

//CAMPOS DE ProyeccionPlanAnualAdqEquipFijIngDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_EQUIP_FIJ_ING:
export interface ProyeccionesPlanesAnualesAdqEquipFijIngI {
  idProyeccionPlanAnualAdqEquipFijIng?: number;
  nombreProyeccionPlanAnualAdqEquipFijIng: String;
  proyeccionPlanAnualAdqGeneralDTO: ProyeccionesPlanesAnualesAdqGeneralesI;
}

export interface ProyeccionesPlanesAnualesAdqEquipFijIngMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
