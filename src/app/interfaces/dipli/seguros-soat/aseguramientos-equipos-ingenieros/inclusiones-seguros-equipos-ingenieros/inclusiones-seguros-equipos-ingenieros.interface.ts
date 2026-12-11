import { AseguramientosEquiposIngenierosI } from '../aseguramientos-equipos-ingenieros.interface';

//CAMPOS DE InclusionSeguroEquipoIngenieroDTO (BACKEND) — TABLA_INCLUSIONES_SEGUROS_EQUIPOS_INGENIEROS:
export interface InclusionesSegurosEquiposIngenierosI {
  idInclusionSeguroEquipoIngeniero?: number;
  fechaHMSIniciacionInclusionSeguroEquipoIngeniero: String;//java.util.Date EN EL BACKEND.
  fechaHMSFinalizacionInclusionSeguroEquipoIngeniero: String;//java.util.Date EN EL BACKEND.
  descripcionInclusionSeguroEquipoIngeniero: String;
  aseguramientoEquipoIngenieroDTO: AseguramientosEquiposIngenierosI;
}

export interface InclusionesSegurosEquiposIngenierosMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
