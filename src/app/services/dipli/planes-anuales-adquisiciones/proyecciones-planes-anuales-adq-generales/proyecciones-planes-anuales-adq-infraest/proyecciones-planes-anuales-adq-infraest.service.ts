import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesAdqInfraestI, ProyeccionesPlanesAnualesAdqInfraestMsj } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-infraest/proyecciones-planes-anuales-adq-infraest.interface';
import { ResponseProyeccionPlanAnualAdqInfraestDTO } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-infraest/responseProyeccionPlanAnualAdqInfraestDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesAdqInfraestService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualAdqInfraest?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualAdqInfraest !== undefined) params = params.set('idProyeccionPlanAnualAdqInfraest', idProyeccionPlanAnualAdqInfraest.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqInfraest/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllInfrastructureAnnualProcurementPlanProjections(idProyeccionPlanAnualAdqInfraest?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqInfraestI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqInfraest !== undefined) params = params.set('idProyeccionPlanAnualAdqInfraest', idProyeccionPlanAnualAdqInfraest.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesAdqInfraestI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqInfraest/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllInfrastructureAnnualProcurementPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualAdqInfraest?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqInfraestI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqInfraest !== undefined) params = params.set('idProyeccionPlanAnualAdqInfraest', idProyeccionPlanAnualAdqInfraest.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqInfraest/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesAdqInfraestI[])
    );
  }

  //CREAR REGISTRO.
  addInfrastructureAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqInfraestI): Observable<ProyeccionesPlanesAnualesAdqInfraestMsj> {
    return this.http.post<ProyeccionesPlanesAnualesAdqInfraestMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqInfraest`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getInfrastructureAnnualProcurementPlanProjectionbyId(idProyeccionPlanAnualAdqInfraest: number): Observable<ResponseProyeccionPlanAnualAdqInfraestDTO> {
    return this.http.get<ResponseProyeccionPlanAnualAdqInfraestDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqInfraest/${idProyeccionPlanAnualAdqInfraest}`);
  }

  //MODIFICAR REGISTRO.
  updateInfrastructureAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqInfraestI): Observable<ProyeccionesPlanesAnualesAdqInfraestMsj> {
    return this.http.put<ProyeccionesPlanesAnualesAdqInfraestMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqInfraest`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteInfrastructureAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqInfraest: number): Observable<ProyeccionesPlanesAnualesAdqInfraestMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesAdqInfraestMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqInfraest/${idProyeccionPlanAnualAdqInfraest}`);
  }

}
