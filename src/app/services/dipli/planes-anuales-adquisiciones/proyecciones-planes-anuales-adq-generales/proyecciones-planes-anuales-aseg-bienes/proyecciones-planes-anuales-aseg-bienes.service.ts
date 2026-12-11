import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesAsegBienesI, ProyeccionesPlanesAnualesAsegBienesMsj } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-aseg-bienes/proyecciones-planes-anuales-aseg-bienes.interface';
import { ResponseProyeccionPlanAnualAsegBienDTO } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-aseg-bienes/responseProyeccionPlanAnualAsegBienDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesAsegBienesService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualAsegBien?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualAsegBien !== undefined) params = params.set('idProyeccionPlanAnualAsegBien', idProyeccionPlanAnualAsegBien.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesAsegBienes/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllAssetInsuranceAnnualPlanProjections(idProyeccionPlanAnualAsegBien?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAsegBienesI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAsegBien !== undefined) params = params.set('idProyeccionPlanAnualAsegBien', idProyeccionPlanAnualAsegBien.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesAsegBienesI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesAsegBienes/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllAssetInsuranceAnnualPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualAsegBien?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAsegBienesI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAsegBien !== undefined) params = params.set('idProyeccionPlanAnualAsegBien', idProyeccionPlanAnualAsegBien.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesAsegBienes/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesAsegBienesI[])
    );
  }

  //CREAR REGISTRO.
  addAssetInsuranceAnnualPlanProjection(registro: ProyeccionesPlanesAnualesAsegBienesI): Observable<ProyeccionesPlanesAnualesAsegBienesMsj> {
    return this.http.post<ProyeccionesPlanesAnualesAsegBienesMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAsegBienes`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getAssetInsuranceAnnualPlanProjectionbyId(idProyeccionPlanAnualAsegBien: number): Observable<ResponseProyeccionPlanAnualAsegBienDTO> {
    return this.http.get<ResponseProyeccionPlanAnualAsegBienDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesAsegBienes/${idProyeccionPlanAnualAsegBien}`);
  }

  //MODIFICAR REGISTRO.
  updateAssetInsuranceAnnualPlanProjection(registro: ProyeccionesPlanesAnualesAsegBienesI): Observable<ProyeccionesPlanesAnualesAsegBienesMsj> {
    return this.http.put<ProyeccionesPlanesAnualesAsegBienesMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAsegBienes`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteAssetInsuranceAnnualPlanProjection(idProyeccionPlanAnualAsegBien: number): Observable<ProyeccionesPlanesAnualesAsegBienesMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesAsegBienesMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAsegBienes/${idProyeccionPlanAnualAsegBien}`);
  }

}
