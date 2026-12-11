import { AseguradorasI } from '../../../seguros/seguros.interface';
import { TiposResponsabilidadesContractualesI } from '../../tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.interface';
import { EquiposIngenierosI } from '../../../dinco/equipos-ingenieros/equipos-ingenieros.interface';

//CAMPOS DE AseguramientoLineaBlancaDTO (BACKEND) — TABLA_ASEGURAMIENTOS_LINEAS_BLANCAS:
export interface AseguramientosLineasBlancasI {
  idAseguramientoLineaBlanca?: number;
  numeroSeguroAseguramientoLineaBlanca: String;
  aseguradoraDTO: AseguradorasI;
  tipoResponsabilidadContractualDTO: TiposResponsabilidadesContractualesI;
  fechaHMSIniciacionAseguramientoLineaBlanca: String;//java.util.Date EN EL BACKEND.
  fechaHMSFinalizacionAseguramientoLineaBlanca: String;//java.util.Date EN EL BACKEND.
  valorSolicitadoAseguramientoLineaBlanca: String;
  equipoIngenieroDTO: EquiposIngenierosI;
}

export interface AseguramientosLineasBlancasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
