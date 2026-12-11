import { ProyeccionesPlanesAnualesAdqCdosIngI } from '../proyecciones-planes-anuales-adq-cdos-ing.interface';

//CAMPOS DE DocumentacionAnexaCotizProyPlAnAdqCdoIngDTO (BACKEND) — TABLA_DOCUMENTACION_ANEXAS_COTIZ_PROY_PL_AN_ADQ_CDOS_ING:
export interface DocumentacionAnexaCotizProyPlAnAdqCdosIngI {
  idDocumentacionAnexaCotizProyPlAnAdqCdoIng?: number;
  nombreDocumentoAnexoCotizProyPlAnAdqCdoIng: String;
  nombreArchivoDocumentoAnexoCotizProyPlAnAdqCdoIng: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  proyeccionPlanAnualAdqCdoIngDTO: ProyeccionesPlanesAnualesAdqCdosIngI;
}

export interface DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
