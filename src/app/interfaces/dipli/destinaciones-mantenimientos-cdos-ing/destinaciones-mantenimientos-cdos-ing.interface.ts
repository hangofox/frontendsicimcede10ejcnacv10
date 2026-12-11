//CAMPOS DE DestinacionMantenimientoCdoIngDTO (BACKEND):
export interface DestinacionesMantenimientosCdosIngI {
  idDestinacionMantenimientoCdoIng?: number;
  nombreDestinacionMantenimientoCdoIng: String;
}

export interface DestinacionesMantenimientosCdosIngMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE; ESTA BANDERA LO INDICA.
}
