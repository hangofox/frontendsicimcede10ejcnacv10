import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { HistorialProyeccionesAnualesMultasYSancionatoriasI, HistorialProyeccionesAnualesMultasYSancionatoriasMsj } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/historial-proyecciones-anuales-multas-y-sancionatorias.interface';
import { ResponseHistorialProyeccionAnualMultaYSancionatoriaDTO } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/responseHistorialProyeccionAnualMultaYSancionatoriaDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class HistorialProyeccionesAnualesMultasYSancionatoriasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idHistorialProyeccionAnualMultaYSancionatoria?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idHistorialProyeccionAnualMultaYSancionatoria !== undefined) params = params.set('idHistorialProyeccionAnualMultaYSancionatoria', idHistorialProyeccionAnualMultaYSancionatoria.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/historialesProyeccionesAnualesMultasYSancionatorias/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllFinesAndSanctionsAnnualProjectionHistories(idHistorialProyeccionAnualMultaYSancionatoria?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesMultasYSancionatoriasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualMultaYSancionatoria !== undefined) params = params.set('idHistorialProyeccionAnualMultaYSancionatoria', idHistorialProyeccionAnualMultaYSancionatoria.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<HistorialProyeccionesAnualesMultasYSancionatoriasI[]>(`${this.baseUrl}/historialesProyeccionesAnualesMultasYSancionatorias/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllFinesAndSanctionsAnnualProjectionHistoriesPag(page: number = 0, size: number = 10, idHistorialProyeccionAnualMultaYSancionatoria?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesMultasYSancionatoriasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualMultaYSancionatoria !== undefined) params = params.set('idHistorialProyeccionAnualMultaYSancionatoria', idHistorialProyeccionAnualMultaYSancionatoria.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/historialesProyeccionesAnualesMultasYSancionatorias/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as HistorialProyeccionesAnualesMultasYSancionatoriasI[])
    );
  }

  //CREAR REGISTRO.
  addFinesAndSanctionsAnnualProjectionHistory(registro: HistorialProyeccionesAnualesMultasYSancionatoriasI): Observable<HistorialProyeccionesAnualesMultasYSancionatoriasMsj> {
    return this.http.post<HistorialProyeccionesAnualesMultasYSancionatoriasMsj>(`${this.baseUrl}/historialesProyeccionesAnualesMultasYSancionatorias`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getFinesAndSanctionsAnnualProjectionHistorybyId(idHistorialProyeccionAnualMultaYSancionatoria: number): Observable<ResponseHistorialProyeccionAnualMultaYSancionatoriaDTO> {
    return this.http.get<ResponseHistorialProyeccionAnualMultaYSancionatoriaDTO>(`${this.baseUrl}/historialesProyeccionesAnualesMultasYSancionatorias/${idHistorialProyeccionAnualMultaYSancionatoria}`);
  }

  //MODIFICAR REGISTRO.
  updateFinesAndSanctionsAnnualProjectionHistory(registro: HistorialProyeccionesAnualesMultasYSancionatoriasI): Observable<HistorialProyeccionesAnualesMultasYSancionatoriasMsj> {
    return this.http.put<HistorialProyeccionesAnualesMultasYSancionatoriasMsj>(`${this.baseUrl}/historialesProyeccionesAnualesMultasYSancionatorias`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteFinesAndSanctionsAnnualProjectionHistory(idHistorialProyeccionAnualMultaYSancionatoria: number): Observable<HistorialProyeccionesAnualesMultasYSancionatoriasMsj> {
    return this.http.delete<HistorialProyeccionesAnualesMultasYSancionatoriasMsj>(`${this.baseUrl}/historialesProyeccionesAnualesMultasYSancionatorias/${idHistorialProyeccionAnualMultaYSancionatoria}`);
  }

}
