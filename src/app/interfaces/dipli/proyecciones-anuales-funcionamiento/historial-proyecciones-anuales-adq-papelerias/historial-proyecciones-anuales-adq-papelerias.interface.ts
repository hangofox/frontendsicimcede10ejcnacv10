import { UnidadesMilitaresI } from '../../../panel-control/unidades-militares/unidades-militares.interface';

//CAMPOS DE HistorialProyeccionAnualAdqPapeleriaDTO (BACKEND) — TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_PAPELERIAS:
export interface HistorialProyeccionesAnualesAdqPapeleriasI {
  idHistorialProyeccionAnualAdqPapeleria?: number;
  numRegHistorialProyeccionAnualAdqPapeleria: String;
  numeroRubroPresupuestalHistProyAnAdqPap: String;
  valorContratoHistorialProyeccionAnualAdqPapeleria: String;
  unidadMilitarDTO: UnidadesMilitaresI;
  nombreArchivoDocumentoAnexoContratHistProyAnAdqPap: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  nombreArchivoDocumentoAnexoCotizHistProyAnAdqPap: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  nombreArchivoDocumentoAnexoPlNecHistProyAnAdqPap: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
}

export interface HistorialProyeccionesAnualesAdqPapeleriasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
