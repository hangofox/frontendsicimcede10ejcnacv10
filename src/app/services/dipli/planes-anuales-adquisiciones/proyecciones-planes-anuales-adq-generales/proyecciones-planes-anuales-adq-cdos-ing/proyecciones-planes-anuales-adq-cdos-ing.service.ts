import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesAdqCdosIngI, ProyeccionesPlanesAnualesAdqCdosIngMsj } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/proyecciones-planes-anuales-adq-cdos-ing.interface';
import { ResponseProyeccionPlanAnualAdqCdoIngDTO } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/responseProyeccionPlanAnualAdqCdoIngDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesAdqCdosIngService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualAdqCdoIng?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualAdqCdoIng !== undefined) params = params.set('idProyeccionPlanAnualAdqCdoIng', idProyeccionPlanAnualAdqCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqCdosIng/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllEngineerCommandAnnualProcurementPlanProjections(idProyeccionPlanAnualAdqCdoIng?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqCdosIngI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqCdoIng !== undefined) params = params.set('idProyeccionPlanAnualAdqCdoIng', idProyeccionPlanAnualAdqCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesAdqCdosIngI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqCdosIng/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllEngineerCommandAnnualProcurementPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualAdqCdoIng?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqCdosIngI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqCdoIng !== undefined) params = params.set('idProyeccionPlanAnualAdqCdoIng', idProyeccionPlanAnualAdqCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqCdosIng/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesAdqCdosIngI[])
    );
  }

  //CREAR REGISTRO.
  addEngineerCommandAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqCdosIngI): Observable<ProyeccionesPlanesAnualesAdqCdosIngMsj> {
    return this.http.post<ProyeccionesPlanesAnualesAdqCdosIngMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqCdosIng`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getEngineerCommandAnnualProcurementPlanProjectionbyId(idProyeccionPlanAnualAdqCdoIng: number): Observable<ResponseProyeccionPlanAnualAdqCdoIngDTO> {
    return this.http.get<ResponseProyeccionPlanAnualAdqCdoIngDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqCdosIng/${idProyeccionPlanAnualAdqCdoIng}`);
  }

  //MODIFICAR REGISTRO.
  updateEngineerCommandAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqCdosIngI): Observable<ProyeccionesPlanesAnualesAdqCdosIngMsj> {
    return this.http.put<ProyeccionesPlanesAnualesAdqCdosIngMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqCdosIng`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteEngineerCommandAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqCdoIng: number): Observable<ProyeccionesPlanesAnualesAdqCdosIngMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesAdqCdosIngMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqCdosIng/${idProyeccionPlanAnualAdqCdoIng}`);
  }

}
