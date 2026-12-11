import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { HistorialProyeccionesAnualesAdqPapeleriasI, HistorialProyeccionesAnualesAdqPapeleriasMsj } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/historial-proyecciones-anuales-adq-papelerias.interface';
import { ResponseHistorialProyeccionAnualAdqPapeleriaDTO } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/responseHistorialProyeccionAnualAdqPapeleriaDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class HistorialProyeccionesAnualesAdqPapeleriasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idHistorialProyeccionAnualAdqPapeleria?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idHistorialProyeccionAnualAdqPapeleria !== undefined) params = params.set('idHistorialProyeccionAnualAdqPapeleria', idHistorialProyeccionAnualAdqPapeleria.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/historialesProyeccionesAnualesAdqPapelerias/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllStationeryAnnualProcurementProjectionHistories(idHistorialProyeccionAnualAdqPapeleria?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesAdqPapeleriasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualAdqPapeleria !== undefined) params = params.set('idHistorialProyeccionAnualAdqPapeleria', idHistorialProyeccionAnualAdqPapeleria.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<HistorialProyeccionesAnualesAdqPapeleriasI[]>(`${this.baseUrl}/historialesProyeccionesAnualesAdqPapelerias/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllStationeryAnnualProcurementProjectionHistoriesPag(page: number = 0, size: number = 10, idHistorialProyeccionAnualAdqPapeleria?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesAdqPapeleriasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualAdqPapeleria !== undefined) params = params.set('idHistorialProyeccionAnualAdqPapeleria', idHistorialProyeccionAnualAdqPapeleria.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/historialesProyeccionesAnualesAdqPapelerias/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as HistorialProyeccionesAnualesAdqPapeleriasI[])
    );
  }

  //CREAR REGISTRO.
  addStationeryAnnualProcurementProjectionHistory(registro: HistorialProyeccionesAnualesAdqPapeleriasI): Observable<HistorialProyeccionesAnualesAdqPapeleriasMsj> {
    return this.http.post<HistorialProyeccionesAnualesAdqPapeleriasMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAdqPapelerias`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getStationeryAnnualProcurementProjectionHistorybyId(idHistorialProyeccionAnualAdqPapeleria: number): Observable<ResponseHistorialProyeccionAnualAdqPapeleriaDTO> {
    return this.http.get<ResponseHistorialProyeccionAnualAdqPapeleriaDTO>(`${this.baseUrl}/historialesProyeccionesAnualesAdqPapelerias/${idHistorialProyeccionAnualAdqPapeleria}`);
  }

  //MODIFICAR REGISTRO.
  updateStationeryAnnualProcurementProjectionHistory(registro: HistorialProyeccionesAnualesAdqPapeleriasI): Observable<HistorialProyeccionesAnualesAdqPapeleriasMsj> {
    return this.http.put<HistorialProyeccionesAnualesAdqPapeleriasMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAdqPapelerias`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteStationeryAnnualProcurementProjectionHistory(idHistorialProyeccionAnualAdqPapeleria: number): Observable<HistorialProyeccionesAnualesAdqPapeleriasMsj> {
    return this.http.delete<HistorialProyeccionesAnualesAdqPapeleriasMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAdqPapelerias/${idHistorialProyeccionAnualAdqPapeleria}`);
  }

}
