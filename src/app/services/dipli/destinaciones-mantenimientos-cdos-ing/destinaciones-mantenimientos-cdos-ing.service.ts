import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DestinacionesMantenimientosCdosIngI, DestinacionesMantenimientosCdosIngMsj } from '../../../interfaces/dipli/destinaciones-mantenimientos-cdos-ing/destinaciones-mantenimientos-cdos-ing.interface';
import { ResponseDestinacionMantenimientoCdoIngDTO } from '../../../interfaces/dipli/destinaciones-mantenimientos-cdos-ing/responseDestinacionMantenimientoCdoIngDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class DestinacionesMantenimientosCdosIngService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idDestinacionMantenimientoCdoIng?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idDestinacionMantenimientoCdoIng !== undefined) params = params.set('idDestinacionMantenimientoCdoIng', idDestinacionMantenimientoCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/destinacionesMantenimientosCdosIng/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllEngineerCommandMaintenanceDestinations(idDestinacionMantenimientoCdoIng?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<DestinacionesMantenimientosCdosIngI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idDestinacionMantenimientoCdoIng !== undefined) params = params.set('idDestinacionMantenimientoCdoIng', idDestinacionMantenimientoCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<DestinacionesMantenimientosCdosIngI[]>(`${this.baseUrl}/destinacionesMantenimientosCdosIng/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllEngineerCommandMaintenanceDestinationsPag(page: number = 0, size: number = 10, idDestinacionMantenimientoCdoIng?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<DestinacionesMantenimientosCdosIngI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idDestinacionMantenimientoCdoIng !== undefined) params = params.set('idDestinacionMantenimientoCdoIng', idDestinacionMantenimientoCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/destinacionesMantenimientosCdosIng/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as DestinacionesMantenimientosCdosIngI[])
    );
  }

  //CREAR REGISTRO.
  addEngineerCommandMaintenanceDestination(registro: DestinacionesMantenimientosCdosIngI): Observable<DestinacionesMantenimientosCdosIngMsj> {
    return this.http.post<DestinacionesMantenimientosCdosIngMsj>(`${this.baseUrl}/destinacionesMantenimientosCdosIng`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getEngineerCommandMaintenanceDestinationbyId(idDestinacionMantenimientoCdoIng: number): Observable<ResponseDestinacionMantenimientoCdoIngDTO> {
    return this.http.get<ResponseDestinacionMantenimientoCdoIngDTO>(`${this.baseUrl}/destinacionesMantenimientosCdosIng/${idDestinacionMantenimientoCdoIng}`);
  }

  //MODIFICAR REGISTRO.
  updateEngineerCommandMaintenanceDestination(registro: DestinacionesMantenimientosCdosIngI): Observable<DestinacionesMantenimientosCdosIngMsj> {
    return this.http.put<DestinacionesMantenimientosCdosIngMsj>(`${this.baseUrl}/destinacionesMantenimientosCdosIng`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteEngineerCommandMaintenanceDestination(idDestinacionMantenimientoCdoIng: number): Observable<DestinacionesMantenimientosCdosIngMsj> {
    return this.http.delete<DestinacionesMantenimientosCdosIngMsj>(`${this.baseUrl}/destinacionesMantenimientosCdosIng/${idDestinacionMantenimientoCdoIng}`);
  }

}
