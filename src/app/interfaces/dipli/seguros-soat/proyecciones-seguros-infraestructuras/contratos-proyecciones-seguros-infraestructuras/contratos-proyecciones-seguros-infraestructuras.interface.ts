import { TiposContratosSegurosInfraestructurasI } from '../../../tipos-contratos-seguros-infraestructuras/tipos-contratos-seguros-infraestructuras.interface';
import { TiposResponsabilidadesContractualesI } from '../../../tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.interface';
import { ProyeccionesSegurosInfraestructurasI } from '../proyecciones-seguros-infraestructuras.interface';

//CAMPOS DE ContratoProyeccionSeguroInfraestructuraDTO (BACKEND) — TABLA_CONTRATOS_PROYECCIONES_SEGUROS_INFRAESTRUCTURAS:
export interface ContratosProyeccionesSegurosInfraestructurasI {
  idContratoProyeccionSeguroInfraestructura?: number;
  numeroContratoSeguroInfraestructura: String;
  fechaHMSContratoProyeccionSeguroInfraestructura: String;//java.util.Date EN EL BACKEND.
  tipoContratoSeguroInfraestructuraDTO: TiposContratosSegurosInfraestructurasI;
  tipoResponsabilidadContractualDTO: TiposResponsabilidadesContractualesI;
  descripcionContratoProyeccionSeguroInfraestructura: String;
  proyeccionSeguroInfraestructuraDTO: ProyeccionesSegurosInfraestructurasI;
}

export interface ContratosProyeccionesSegurosInfraestructurasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
