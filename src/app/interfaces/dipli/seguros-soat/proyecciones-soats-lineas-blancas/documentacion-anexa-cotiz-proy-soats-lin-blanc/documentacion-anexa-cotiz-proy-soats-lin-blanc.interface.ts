import { ProyeccionesSoatsLineasBlancasI } from '../proyecciones-soats-lineas-blancas.interface';

//CAMPOS DE DocumentacionAnexaCotizProySoatLinBlancDTO (BACKEND) — TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_SOATS_LIN_BLANC:
export interface DocumentacionAnexaCotizProySoatsLinBlancI {
  idDocumentacionAnexaCotizProySoatLinBlanc?: number;
  nombreDocumentoAnexoCotizProySoatLinBlanc: String;
  nombreArchivoDocumentoAnexoCotizProySoatLinBlanc: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  proyeccionSoatLineaBlancaDTO: ProyeccionesSoatsLineasBlancasI;
}

export interface DocumentacionAnexaCotizProySoatsLinBlancMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
