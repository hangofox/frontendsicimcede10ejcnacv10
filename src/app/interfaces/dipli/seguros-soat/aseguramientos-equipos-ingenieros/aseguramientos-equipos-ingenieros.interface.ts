import { AseguradorasI } from '../../../seguros/seguros.interface';
import { EquiposIngenierosI } from '../../../dinco/equipos-ingenieros/equipos-ingenieros.interface';

//CAMPOS DE AseguramientoEquipoIngenieroDTO (BACKEND) — TABLA_ASEGURAMIENTOS_EQUIPOS_INGENIEROS:
export interface AseguramientosEquiposIngenierosI {
  idAseguramientoEquipoIngeniero?: number;
  numeroSeguroAseguramientoEquipoIngeniero: String;
  aseguradoraDTO: AseguradorasI;
  fechaHMSIniciacionAseguramientoEquipoIngeniero: String;//java.util.Date EN EL BACKEND.
  fechaHMSFinalizacionAseguramientoEquipoIngeniero: String;//java.util.Date EN EL BACKEND.
  valorSolicitadoAseguramientoEquipoIngeniero: String;
  equipoIngenieroDTO: EquiposIngenierosI;
}

export interface AseguramientosEquiposIngenierosMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
