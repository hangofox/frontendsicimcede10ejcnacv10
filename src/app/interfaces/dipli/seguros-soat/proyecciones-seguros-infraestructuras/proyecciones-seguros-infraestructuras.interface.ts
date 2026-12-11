import { InfraestructurasI } from '../../../digei/finca-raiz/infraestructuras/infraestructuras.interface';

//CAMPOS DE ProyeccionSeguroInfraestructuraDTO (BACKEND) — TABLA_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS:
export interface ProyeccionesSegurosInfraestructurasI {
  idProyeccionSeguroInfraestructura?: number;
  valorSolicitadoProySegInfraest: String;
  valorSolicitadoTodoRiesgoProySegInfraest: String;
  valorSolicitadoRenegociacionProySegInfraest: String;
  infraestructuraDTO: InfraestructurasI;
}

export interface ProyeccionesSegurosInfraestructurasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
