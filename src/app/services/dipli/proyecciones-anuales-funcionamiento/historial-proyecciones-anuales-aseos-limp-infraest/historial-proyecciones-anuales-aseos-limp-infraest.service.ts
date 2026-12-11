import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { HistorialProyeccionesAnualesAseosLimpInfraestI, HistorialProyeccionesAnualesAseosLimpInfraestMsj } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/historial-proyecciones-anuales-aseos-limp-infraest.interface';
import { ResponseHistorialProyeccionAnualAseoLimpInfraestDTO } from '../../../../interfaces/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/responseHistorialProyeccionAnualAseoLimpInfraestDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class HistorialProyeccionesAnualesAseosLimpInfraestService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idHistorialProyeccionAnualAseoLimpInfraest?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idHistorialProyeccionAnualAseoLimpInfraest !== undefined) params = params.set('idHistorialProyeccionAnualAseoLimpInfraest', idHistorialProyeccionAnualAseoLimpInfraest.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/historialesProyeccionesAnualesAseoLimpInfraest/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllInfrastructureCleaningAnnualProjectionHistories(idHistorialProyeccionAnualAseoLimpInfraest?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesAseosLimpInfraestI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualAseoLimpInfraest !== undefined) params = params.set('idHistorialProyeccionAnualAseoLimpInfraest', idHistorialProyeccionAnualAseoLimpInfraest.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<HistorialProyeccionesAnualesAseosLimpInfraestI[]>(`${this.baseUrl}/historialesProyeccionesAnualesAseoLimpInfraest/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllInfrastructureCleaningAnnualProjectionHistoriesPag(page: number = 0, size: number = 10, idHistorialProyeccionAnualAseoLimpInfraest?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<HistorialProyeccionesAnualesAseosLimpInfraestI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idHistorialProyeccionAnualAseoLimpInfraest !== undefined) params = params.set('idHistorialProyeccionAnualAseoLimpInfraest', idHistorialProyeccionAnualAseoLimpInfraest.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/historialesProyeccionesAnualesAseoLimpInfraest/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as HistorialProyeccionesAnualesAseosLimpInfraestI[])
    );
  }

  //CREAR REGISTRO.
  addInfrastructureCleaningAnnualProjectionHistory(registro: HistorialProyeccionesAnualesAseosLimpInfraestI): Observable<HistorialProyeccionesAnualesAseosLimpInfraestMsj> {
    return this.http.post<HistorialProyeccionesAnualesAseosLimpInfraestMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAseoLimpInfraest`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getInfrastructureCleaningAnnualProjectionHistorybyId(idHistorialProyeccionAnualAseoLimpInfraest: number): Observable<ResponseHistorialProyeccionAnualAseoLimpInfraestDTO> {
    return this.http.get<ResponseHistorialProyeccionAnualAseoLimpInfraestDTO>(`${this.baseUrl}/historialesProyeccionesAnualesAseoLimpInfraest/${idHistorialProyeccionAnualAseoLimpInfraest}`);
  }

  //MODIFICAR REGISTRO.
  updateInfrastructureCleaningAnnualProjectionHistory(registro: HistorialProyeccionesAnualesAseosLimpInfraestI): Observable<HistorialProyeccionesAnualesAseosLimpInfraestMsj> {
    return this.http.put<HistorialProyeccionesAnualesAseosLimpInfraestMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAseoLimpInfraest`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteInfrastructureCleaningAnnualProjectionHistory(idHistorialProyeccionAnualAseoLimpInfraest: number): Observable<HistorialProyeccionesAnualesAseosLimpInfraestMsj> {
    return this.http.delete<HistorialProyeccionesAnualesAseosLimpInfraestMsj>(`${this.baseUrl}/historialesProyeccionesAnualesAseoLimpInfraest/${idHistorialProyeccionAnualAseoLimpInfraest}`);
  }

}
