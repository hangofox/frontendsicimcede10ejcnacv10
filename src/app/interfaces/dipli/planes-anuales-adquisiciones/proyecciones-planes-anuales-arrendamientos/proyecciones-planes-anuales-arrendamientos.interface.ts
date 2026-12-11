import { InfraestructurasArrendadasI } from '../../../digei/finca-raiz/infraestructuras-arrendadas/infraestructuras-arrendadas.interface';

//CAMPOS DE ProyeccionPlanAnualArrendamientoDTO (BACKEND) — TABLA_PROYECCIONES_PLANES_ANUALES_ARRENDAMIENTOS:
export interface ProyeccionesPlanesAnualesArrendamientosI {
  idProyeccionPlanAnualArrendamiento?: number;
  nombreProyeccionPlanAnualArrendamiento: String;
  infraestructuraArrendadaDTO: InfraestructurasArrendadasI;
}

export interface ProyeccionesPlanesAnualesArrendamientosMsj {
  mensaje: string;
  banderaexito?: boolean;//EL BACKEND RESPONDE HTTP 200 AUNQUE NO GUARDE (EJ. REGISTRO REPETIDO); ESTA BANDERA LO INDICA.
}
