import { InfraestructurasI } from '../../../digei/finca-raiz/infraestructuras/infraestructuras.interface';

//CAMPOS DE HistorialProyeccionAnualAseoLimpInfraestDTO (BACKEND) — TABLA_HISTORIAL_PROYECCIONES_ANUALES_ASEOS_LIMP_INFRAEST:
export interface HistorialProyeccionesAnualesAseosLimpInfraestI {
  idHistorialProyeccionAnualAseoLimpInfraest?: number;
  numRegHistorialProyeccionAnualAseoLimpInfraest: String;
  valorContratoHistorialProyeccionAnualAseoLimpInfraest: String;
  numeroPersonalHumanoHistProyAnAseoLimpInfraest: String;
  nombreArchivoDocumentoAnexoContratHistProyAnAseoLimpInfraest: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  nombreArchivoDocumentoAnexoCotizHistProyAnAseoLimpInfraest: String | null;//NOMBRE DEL ARCHIVO EN EL SERVIDOR DE ARCHIVOS.
  infraestructuraDTO: InfraestructurasI;
}

export interface HistorialProyeccionesAnualesAseosLimpInfraestMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
