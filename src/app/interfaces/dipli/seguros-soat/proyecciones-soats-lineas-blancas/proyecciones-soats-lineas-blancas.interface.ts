import { EquiposIngenierosI } from '../../../dinco/equipos-ingenieros/equipos-ingenieros.interface';

//CAMPOS DE ProyeccionSoatLineaBlancaDTO (BACKEND) — TABLA_PROYECCIONES_SOATS_LINEAS_BLANCAS:
export interface ProyeccionesSoatsLineasBlancasI {
  idProyeccionSoatLineaBlanca?: number;
  valorSolicitadoProyeccionSoatLineaBlanca: String;
  fechaHMSProyeccionSoatLineaBlanca: String;//java.util.Date EN EL BACKEND.
  equipoIngenieroDTO: EquiposIngenierosI;
}

export interface ProyeccionesSoatsLineasBlancasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
