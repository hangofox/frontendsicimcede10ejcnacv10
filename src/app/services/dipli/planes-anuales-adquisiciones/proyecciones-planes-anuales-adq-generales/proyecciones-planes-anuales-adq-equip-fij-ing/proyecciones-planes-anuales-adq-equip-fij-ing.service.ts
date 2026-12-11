import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesAdqEquipFijIngI, ProyeccionesPlanesAnualesAdqEquipFijIngMsj } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-equip-fij-ing/proyecciones-planes-anuales-adq-equip-fij-ing.interface';
import { ResponseProyeccionPlanAnualAdqEquipFijIngDTO } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-equip-fij-ing/responseProyeccionPlanAnualAdqEquipFijIngDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesAdqEquipFijIngService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualAdqEquipFijIng?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualAdqEquipFijIng !== undefined) params = params.set('idProyeccionPlanAnualAdqEquipFijIng', idProyeccionPlanAnualAdqEquipFijIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqEquipFijIng/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllFixedEngineerEquipmentAnnualProcurementPlanProjections(idProyeccionPlanAnualAdqEquipFijIng?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqEquipFijIngI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqEquipFijIng !== undefined) params = params.set('idProyeccionPlanAnualAdqEquipFijIng', idProyeccionPlanAnualAdqEquipFijIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesAdqEquipFijIngI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqEquipFijIng/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllFixedEngineerEquipmentAnnualProcurementPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualAdqEquipFijIng?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesAdqEquipFijIngI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualAdqEquipFijIng !== undefined) params = params.set('idProyeccionPlanAnualAdqEquipFijIng', idProyeccionPlanAnualAdqEquipFijIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqEquipFijIng/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesAdqEquipFijIngI[])
    );
  }

  //CREAR REGISTRO.
  addFixedEngineerEquipmentAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqEquipFijIngI): Observable<ProyeccionesPlanesAnualesAdqEquipFijIngMsj> {
    return this.http.post<ProyeccionesPlanesAnualesAdqEquipFijIngMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqEquipFijIng`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getFixedEngineerEquipmentAnnualProcurementPlanProjectionbyId(idProyeccionPlanAnualAdqEquipFijIng: number): Observable<ResponseProyeccionPlanAnualAdqEquipFijIngDTO> {
    return this.http.get<ResponseProyeccionPlanAnualAdqEquipFijIngDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqEquipFijIng/${idProyeccionPlanAnualAdqEquipFijIng}`);
  }

  //MODIFICAR REGISTRO.
  updateFixedEngineerEquipmentAnnualProcurementPlanProjection(registro: ProyeccionesPlanesAnualesAdqEquipFijIngI): Observable<ProyeccionesPlanesAnualesAdqEquipFijIngMsj> {
    return this.http.put<ProyeccionesPlanesAnualesAdqEquipFijIngMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqEquipFijIng`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteFixedEngineerEquipmentAnnualProcurementPlanProjection(idProyeccionPlanAnualAdqEquipFijIng: number): Observable<ProyeccionesPlanesAnualesAdqEquipFijIngMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesAdqEquipFijIngMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesAdqEquipFijIng/${idProyeccionPlanAnualAdqEquipFijIng}`);
  }

}
