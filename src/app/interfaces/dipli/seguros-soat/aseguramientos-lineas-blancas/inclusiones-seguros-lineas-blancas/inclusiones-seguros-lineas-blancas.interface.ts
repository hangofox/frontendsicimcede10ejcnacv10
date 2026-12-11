import { AseguramientosLineasBlancasI } from '../aseguramientos-lineas-blancas.interface';

//CAMPOS DE InclusionSeguroLineaBlancaDTO (BACKEND) — TABLA_INCLUSIONES_SEGUROS_LINEAS_BLANCAS:
export interface InclusionesSegurosLineasBlancasI {
  idInclusionSeguroLineaBlanca?: number;
  fechaHMSIniciacionInclusionSeguroLineaBlanca: String;//java.util.Date EN EL BACKEND.
  fechaHMSFinalizacionInclusionSeguroLineaBlanca: String;//java.util.Date EN EL BACKEND.
  descripcionInclusionSeguroLineaBlanca: String;
  aseguramientoLineaBlancaDTO: AseguramientosLineasBlancasI;
}

export interface InclusionesSegurosLineasBlancasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
