import { UnidadesMilitaresI } from '../../../panel-control/unidades-militares/unidades-militares.interface';

//CAMPOS DE HistorialProyeccionAnualMultaYSancionatoriaDTO (BACKEND) — TABLA_HISTORIAL_PROYECCIONES_ANUALES_MULTAS_Y_SANCIONATORIAS:
export interface HistorialProyeccionesAnualesMultasYSancionatoriasI {
  idHistorialProyeccionAnualMultaYSancionatoria?: number;
  numRegHistorialProyeccionAnualMultaYSancionatoria: String;
  numeroAutoAmbientalHistProyAnMultYSanc: String;
  denominacionAutoAmbientalHistProyAnMultYSanc: String;
  valorPresupuestalHistProyAnMultYSanc: String;
  unidadMilitarDTO: UnidadesMilitaresI;
  observacionesAutoAmbientalHistProyAnMultYSanc: String;
  nombreArchivoDocumentoAnexoHistProyAnMultYSanc: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
}

export interface HistorialProyeccionesAnualesMultasYSancionatoriasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
