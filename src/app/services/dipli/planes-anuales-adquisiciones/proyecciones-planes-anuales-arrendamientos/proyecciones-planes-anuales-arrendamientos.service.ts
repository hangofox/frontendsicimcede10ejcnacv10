import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesArrendamientosI, ProyeccionesPlanesAnualesArrendamientosMsj } from '../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/proyecciones-planes-anuales-arrendamientos.interface';
import { ResponseProyeccionPlanAnualArrendamientoDTO } from '../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/responseProyeccionPlanAnualArrendamientoDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesArrendamientosService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualArrendamiento?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualArrendamiento !== undefined) params = params.set('idProyeccionPlanAnualArrendamiento', idProyeccionPlanAnualArrendamiento.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesArrendamientos/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllLeaseAnnualPlanProjections(idProyeccionPlanAnualArrendamiento?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesArrendamientosI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualArrendamiento !== undefined) params = params.set('idProyeccionPlanAnualArrendamiento', idProyeccionPlanAnualArrendamiento.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesArrendamientosI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesArrendamientos/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllLeaseAnnualPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualArrendamiento?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesArrendamientosI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualArrendamiento !== undefined) params = params.set('idProyeccionPlanAnualArrendamiento', idProyeccionPlanAnualArrendamiento.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesArrendamientos/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesArrendamientosI[])
    );
  }

  //CREAR REGISTRO.
  addLeaseAnnualPlanProjection(registro: ProyeccionesPlanesAnualesArrendamientosI): Observable<ProyeccionesPlanesAnualesArrendamientosMsj> {
    return this.http.post<ProyeccionesPlanesAnualesArrendamientosMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesArrendamientos`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getLeaseAnnualPlanProjectionbyId(idProyeccionPlanAnualArrendamiento: number): Observable<ResponseProyeccionPlanAnualArrendamientoDTO> {
    return this.http.get<ResponseProyeccionPlanAnualArrendamientoDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesArrendamientos/${idProyeccionPlanAnualArrendamiento}`);
  }

  //MODIFICAR REGISTRO.
  updateLeaseAnnualPlanProjection(registro: ProyeccionesPlanesAnualesArrendamientosI): Observable<ProyeccionesPlanesAnualesArrendamientosMsj> {
    return this.http.put<ProyeccionesPlanesAnualesArrendamientosMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesArrendamientos`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteLeaseAnnualPlanProjection(idProyeccionPlanAnualArrendamiento: number): Observable<ProyeccionesPlanesAnualesArrendamientosMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesArrendamientosMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesArrendamientos/${idProyeccionPlanAnualArrendamiento}`);
  }

}
