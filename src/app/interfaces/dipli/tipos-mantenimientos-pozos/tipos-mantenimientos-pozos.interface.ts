//CAMPOS DE TipoMantenimientoPozoDTO (BACKEND):
export interface TiposMantenimientosPozosI {
  idTipoMantenimientoPozo?: number;
  nombreTipoMantenimientoPozo: String;
}

export interface TiposMantenimientosPozosMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE; ESTA BANDERA LO INDICA.
}
