import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesPlanesAnualesEquipSubsI, ProyeccionesPlanesAnualesEquipSubsMsj } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-equip-subs/proyecciones-planes-anuales-equip-subs.interface';
import { ResponseProyeccionPlanAnualEquipSubsDTO } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-equip-subs/responseProyeccionPlanAnualEquipSubsDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesPlanesAnualesEquipSubsService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionPlanAnualEquipSubs?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionPlanAnualEquipSubs !== undefined) params = params.set('idProyeccionPlanAnualEquipSubs', idProyeccionPlanAnualEquipSubs.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesPlanesAnualesEquipSubs/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllEngineerEquipmentGoodsAndServicesAnnualPlanProjections(idProyeccionPlanAnualEquipSubs?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesEquipSubsI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualEquipSubs !== undefined) params = params.set('idProyeccionPlanAnualEquipSubs', idProyeccionPlanAnualEquipSubs.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesPlanesAnualesEquipSubsI[]>(`${this.baseUrl}/proyeccionesPlanesAnualesEquipSubs/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllEngineerEquipmentGoodsAndServicesAnnualPlanProjectionsPag(page: number = 0, size: number = 10, idProyeccionPlanAnualEquipSubs?: number, keyword?: String, idProyeccionPlanAnualAdqGeneral?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesPlanesAnualesEquipSubsI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionPlanAnualEquipSubs !== undefined) params = params.set('idProyeccionPlanAnualEquipSubs', idProyeccionPlanAnualEquipSubs.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqGeneral !== undefined) params = params.set('idProyeccionPlanAnualAdqGeneral', idProyeccionPlanAnualAdqGeneral.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesPlanesAnualesEquipSubs/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesPlanesAnualesEquipSubsI[])
    );
  }

  //CREAR REGISTRO.
  addEngineerEquipmentGoodsAndServicesAnnualPlanProjection(registro: ProyeccionesPlanesAnualesEquipSubsI): Observable<ProyeccionesPlanesAnualesEquipSubsMsj> {
    return this.http.post<ProyeccionesPlanesAnualesEquipSubsMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesEquipSubs`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getEngineerEquipmentGoodsAndServicesAnnualPlanProjectionbyId(idProyeccionPlanAnualEquipSubs: number): Observable<ResponseProyeccionPlanAnualEquipSubsDTO> {
    return this.http.get<ResponseProyeccionPlanAnualEquipSubsDTO>(`${this.baseUrl}/proyeccionesPlanesAnualesEquipSubs/${idProyeccionPlanAnualEquipSubs}`);
  }

  //MODIFICAR REGISTRO.
  updateEngineerEquipmentGoodsAndServicesAnnualPlanProjection(registro: ProyeccionesPlanesAnualesEquipSubsI): Observable<ProyeccionesPlanesAnualesEquipSubsMsj> {
    return this.http.put<ProyeccionesPlanesAnualesEquipSubsMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesEquipSubs`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteEngineerEquipmentGoodsAndServicesAnnualPlanProjection(idProyeccionPlanAnualEquipSubs: number): Observable<ProyeccionesPlanesAnualesEquipSubsMsj> {
    return this.http.delete<ProyeccionesPlanesAnualesEquipSubsMsj>(`${this.baseUrl}/proyeccionesPlanesAnualesEquipSubs/${idProyeccionPlanAnualEquipSubs}`);
  }

}
