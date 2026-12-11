import { ProyeccionesSegurosInfraestructurasI } from '../proyecciones-seguros-infraestructuras.interface';

//CAMPOS DE InclusionSeguroInfraestructuraDTO (BACKEND) — TABLA_INCLUSIONES_SEGUROS_INFRAESTRUCTURAS:
export interface InclusionesSegurosInfraestructurasI {
  idInclusionSeguroInfraestructura?: number;
  fechaHMSIniciacionInclusionSeguroInfraestructura: String;//java.util.Date EN EL BACKEND.
  fechaHMSFinalizacionInclusionSeguroInfraestructura: String;//java.util.Date EN EL BACKEND.
  descripcionInclusionSeguroInfraestructura: String;
  proyeccionSeguroInfraestructuraDTO: ProyeccionesSegurosInfraestructurasI;
}

export interface InclusionesSegurosInfraestructurasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
