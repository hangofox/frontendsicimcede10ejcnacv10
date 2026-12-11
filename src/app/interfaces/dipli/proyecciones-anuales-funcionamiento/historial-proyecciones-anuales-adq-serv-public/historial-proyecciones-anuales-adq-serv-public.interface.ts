import { TiposServiciosPublicosI } from '../../tipos-servicios-publicos/tipos-servicios-publicos.interface';
import { UnidadesMilitaresI } from '../../../panel-control/unidades-militares/unidades-militares.interface';
import { InfraestructurasI } from '../../../digei/finca-raiz/infraestructuras/infraestructuras.interface';

//CAMPOS DE HistorialProyeccionAnualAdqServPublicDTO (BACKEND) — TABLA_HISTORIAL_PROYECCIONES_ANUALES_ADQ_SERV_PUBLIC:
export interface HistorialProyeccionesAnualesAdqServPublicI {
  idHistorialProyeccionAnualAdqServPublic?: number;
  numRegHistorialProyeccionAnualAdqServPublic: String;
  tipoServicioPublicoDTO: TiposServiciosPublicosI;
  valorTotalHistorialPagoAnualAdqServPublic: String;
  fechaHMSHistorialPagoAnualAdqServPublic: String;//java.util.Date EN EL BACKEND.
  telefonoHistorialPagoAnualAdqServPublic: String;
  movilHistorialPagoAnualAdqServPublic: String;
  unidadMilitarDTO: UnidadesMilitaresI;
  nombreArchivoDocumentoAnexoFactHistPagAnAdqServPublic: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  infraestructuraDTO: InfraestructurasI;
}

export interface HistorialProyeccionesAnualesAdqServPublicMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
