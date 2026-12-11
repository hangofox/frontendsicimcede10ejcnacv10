import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesAdqGeneralesI, ProyeccionesPlanesAnualesAdqGeneralesMsj } from '../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { ResponseProyeccionPlanAnualAdqGeneralDTO } from '../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/responseProyeccionPlanAnualAdqGeneralDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesAdqGeneralesService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualAdqGeneral?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqGenerales/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllGeneralAnnualProcurementPlanProjections(idProyeccionPlanAnualAdqGeneral?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqGeneralesI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesAdqGeneralesI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqGenerales/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllGeneralAnnualProcurementPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualAdqGeneral?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqGeneralesI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqGenerales/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesAdqGeneralesI[])
    );
  }

  //CREAR REGISTRO.
  addGeneralAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqGeneralesI): Observable<ProyeccionesPlanesAnualesAdqGeneralesMsj> {
    return this.http.post<ProyeccionesPlanesAnualesAdqGeneralesMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqGenerales`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getGeneralAnnualProcurementPlanProjectionbyId(idProyeccionPlanAnualAdqGeneral: number): Observable<ResponseProyeccionPlanAnualAdqGeneralDTO> {
    return this.http.get<ResponseProyeccionPlanAnualAdqGeneralDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqGenerales/${idProyeccionPlanAnualAdqGeneral}`);
  }

  //MODIFICAR REGISTRO.
  updateGeneralAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqGeneralesI): Observable<ProyeccionesPlanesAnualesAdqGeneralesMsj> {
    return this.http.put<ProyeccionesPlanesAnualesAdqGeneralesMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqGenerales`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteGeneralAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqGeneral: number): Observable<ProyeccionesPlanesAnualesAdqGeneralesMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesAdqGeneralesMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqGenerales/${idProyeccionPlanAnualAdqGeneral}`);
  }

}
