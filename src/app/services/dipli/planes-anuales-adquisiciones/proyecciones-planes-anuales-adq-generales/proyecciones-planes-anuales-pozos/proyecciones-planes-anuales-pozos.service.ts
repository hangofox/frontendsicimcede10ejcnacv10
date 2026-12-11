import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesPozosI, ProyeccionesPlanesAnualesPozosMsj } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-pozos/proyecciones-planes-anuales-pozos.interface';
import { ResponseProyeccionPlanAnualPozoDTO } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-pozos/responseProyeccionPlanAnualPozoDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesPozosService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualPozo?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualPozo !== undefined) params = params.set('idProyeccionPlanAnualPozo', idProyeccionPlanAnualPozo.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesPozos/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllWellAnnualPlanProjections(idProyeccionPlanAnualPozo?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesPozosI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualPozo !== undefined) params = params.set('idProyeccionPlanAnualPozo', idProyeccionPlanAnualPozo.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesPozosI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesPozos/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllWellAnnualPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualPozo?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesPozosI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualPozo !== undefined) params = params.set('idProyeccionPlanAnualPozo', idProyeccionPlanAnualPozo.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesPozos/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesPozosI[])
    );
  }

  //CREAR REGISTRO.
  addWellAnnualPlanProjection(registro: ProyeccionesPlanesAnualesPozosI): Observable<ProyeccionesPlanesAnualesPozosMsj> {
    return this.http.post<ProyeccionesPlanesAnualesPozosMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesPozos`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getWellAnnualPlanProjectionbyId(idProyeccionPlanAnualPozo: number): Observable<ResponseProyeccionPlanAnualPozoDTO> {
    return this.http.get<ResponseProyeccionPlanAnualPozoDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesPozos/${idProyeccionPlanAnualPozo}`);
  }

  //MODIFICAR REGISTRO.
  updateWellAnnualPlanProjection(registro: ProyeccionesPlanesAnualesPozosI): Observable<ProyeccionesPlanesAnualesPozosMsj> {
    return this.http.put<ProyeccionesPlanesAnualesPozosMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesPozos`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteWellAnnualPlanProjection(idProyeccionPlanAnualPozo: number): Observable<ProyeccionesPlanesAnualesPozosMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesPozosMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesPozos/${idProyeccionPlanAnualPozo}`);
  }

}
