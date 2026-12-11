import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { HistorialProyeccionesAnualesAdqServPublicI, HistorialProyeccionesAnualesAdqServPublicMsj } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/historial-proyecciones-anuales-adq-serv-public.interface';
import { ResponseHistorialProyeccionAnualAdqServPublicDTO } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/responseHistorialProyeccionAnualAdqServPublicDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class HistorialProyeccionesAnualesAdqServPublicService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idHistorialProyeccionAnualAdqServPublic?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idHistorialProyeccionAnualAdqServPublic !== undefined) params = params.set('idHistorialProyeccionAnualAdqServPublic', idHistorialProyeccionAnualAdqServPublic.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/historialesProyeccionesAnualesAdqServPublic/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllPublicServicesAnnualProcurementProjectionHistories(idHistorialProyeccionAnualAdqServPublic?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesAdqServPublicI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualAdqServPublic !== undefined) params = params.set('idHistorialProyeccionAnualAdqServPublic', idHistorialProyeccionAnualAdqServPublic.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<HistorialProyeccionesAnualesAdqServPublicI[]>(`${this.baseUrl}/historialesProyeccionesAnualesAdqServPublic/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllPublicServicesAnnualProcurementProjectionHistoriesPag(page: number = 0, size: number = 10, idHistorialProyeccionAnualAdqServPublic?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesAdqServPublicI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualAdqServPublic !== undefined) params = params.set('idHistorialProyeccionAnualAdqServPublic', idHistorialProyeccionAnualAdqServPublic.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/historialesProyeccionesAnualesAdqServPublic/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as HistorialProyeccionesAnualesAdqServPublicI[])
    );
  }

  //CREAR REGISTRO.
  addPublicServicesAnnualProcurementProjectionHistory(registro: HistorialProyeccionesAnualesAdqServPublicI): Observable<HistorialProyeccionesAnualesAdqServPublicMsj> {
    return this.http.post<HistorialProyeccionesAnualesAdqServPublicMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAdqServPublic`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getPublicServicesAnnualProcurementProjectionHistorybyId(idHistorialProyeccionAnualAdqServPublic: number): Observable<ResponseHistorialProyeccionAnualAdqServPublicDTO> {
    return this.http.get<ResponseHistorialProyeccionAnualAdqServPublicDTO>(`${this.baseUrl}/historialesProyeccionesAnualesAdqServPublic/${idHistorialProyeccionAnualAdqServPublic}`);
  }

  //MODIFICAR REGISTRO.
  updatePublicServicesAnnualProcurementProjectionHistory(registro: HistorialProyeccionesAnualesAdqServPublicI): Observable<HistorialProyeccionesAnualesAdqServPublicMsj> {
    return this.http.put<HistorialProyeccionesAnualesAdqServPublicMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAdqServPublic`, registro);
  }

  //ELIMINAR REGISTRO.
  deletePublicServicesAnnualProcurementProjectionHistory(idHistorialProyeccionAnualAdqServPublic: number): Observable<HistorialProyeccionesAnualesAdqServPublicMsj> {
    return this.http.delete<HistorialProyeccionesAnualesAdqServPublicMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAdqServPublic/${idHistorialProyeccionAnualAdqServPublic}`);
  }

}
