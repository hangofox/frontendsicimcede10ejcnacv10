//CAMPOS DE TipoServicioPublicoDTO (BACKEND):
export interface TiposServiciosPublicosI {
  idTipoServicioPublico?: number;
  nombreTipoServicioPublico: String;
}

export interface TiposServiciosPublicosMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE; ESTA BANDERA LO INDICA.
}
