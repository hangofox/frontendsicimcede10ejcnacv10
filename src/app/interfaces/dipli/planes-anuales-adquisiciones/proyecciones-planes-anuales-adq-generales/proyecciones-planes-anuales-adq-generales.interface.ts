//CAMPOS DE ProyeccionPlanAnualAdqGeneralDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_GENERALES:
export interface ProyeccionesPlanesAnualesAdqGeneralesI {
  idProyeccionPlanAnualAdqGeneral?: number;
  nombreProyeccionPlanAnualAdqGeneral: String;
}

export interface ProyeccionesPlanesAnualesAdqGeneralesMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
