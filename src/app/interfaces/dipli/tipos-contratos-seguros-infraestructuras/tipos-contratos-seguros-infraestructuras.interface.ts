//CAMPOS DE TipoContratoSeguroInfraestructuraDTO (BACKEND):
export interface TiposContratosSegurosInfraestructurasI {
  idTipoContratoSeguroInfraestructura?: number;
  nombreTipoContratoSeguroInfraestructura: String;
}

export interface TiposContratosSegurosInfraestructurasMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE; ESTA BANDERA LO INDICA.
}
