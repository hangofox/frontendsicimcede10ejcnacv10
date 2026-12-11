//CAMPOS DE TipoResponsabilidadContractualDTO (BACKEND):
export interface TiposResponsabilidadesContractualesI {
  idTipoResponsabilidadContractual?: number;
  nombreTipoResponsabilidadContractual: String;
}

export interface TiposResponsabilidadesContractualesMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE; ESTA BANDERA LO INDICA.
}
