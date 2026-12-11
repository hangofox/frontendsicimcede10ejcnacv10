import { EquiposIngenierosI } from '../../../../dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../proyecciones-planes-anuales-adq-generales.interface';

//CAMPOS DE ProyeccionPlanAnualEquipSubsDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_EQUIP_SUBS:
export interface ProyeccionesPlanesAnualesEquipSubsI {
  idProyeccionPlanAnualEquipSubs?: number;
  nombreProyeccionPlanAnualEquipSubs: String;
  nombreYNumeroRubroProyeccionPlanAnualEquipSubs: String;
  valorSolicitadoProyeccionPlanAnualEquipSubs: String;
  nombreBienOServicioProyeccionPlanAnualEquipSubs: String;
  nombreArchivoDocumentoAnexoProyPlAnNecEquipSubs: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  equipoIngenieroDTO: EquiposIngenierosI;
  proyeccionPlanAnualAdqGeneralDTO: ProyeccionesPlanesAnualesAdqGeneralesI;
}

export interface ProyeccionesPlanesAnualesEquipSubsMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
