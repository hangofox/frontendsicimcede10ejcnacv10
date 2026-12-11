import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { InclusionesSegurosEquiposIngenierosI, InclusionesSegurosEquiposIngenierosMsj } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros.interface';
import { ResponseInclusionSeguroEquipoIngenieroDTO } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/inclusiones-seguros-equipos-ingenieros/responseInclusionSeguroEquipoIngenieroDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class InclusionesSegurosEquiposIngenierosService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idInclusionSeguroEquipoIngeniero?: number, keyword?: String, idAseguramientoEquipoIngeniero?: number): Observable<number> {
    let params = new HttpParams();
    if (idInclusionSeguroEquipoIngeniero !== undefined) params = params.set('idInclusionSeguroEquipoIngeniero', idInclusionSeguroEquipoIngeniero.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idAseguramientoEquipoIngeniero !== undefined) params = params.set('idAseguramientoEquipoIngeniero', idAseguramientoEquipoIngeniero.toString());
    return this.http.get<number>(`${this.baseUrl}/inclusionesSeguroEquipoIngeniero/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllEngineerEquipmentInsuranceInclusions(idInclusionSeguroEquipoIngeniero?: number, keyword?: String, idAseguramientoEquipoIngeniero?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<InclusionesSegurosEquiposIngenierosI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idInclusionSeguroEquipoIngeniero !== undefined) params = params.set('idInclusionSeguroEquipoIngeniero', idInclusionSeguroEquipoIngeniero.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idAseguramientoEquipoIngeniero !== undefined) params = params.set('idAseguramientoEquipoIngeniero', idAseguramientoEquipoIngeniero.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<InclusionesSegurosEquiposIngenierosI[]>(`${this.baseUrl}/inclusionesSeguroEquipoIngeniero/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllEngineerEquipmentInsuranceInclusionsPag(page: number = 0, size: number = 10, idInclusionSeguroEquipoIngeniero?: number, keyword?: String, idAseguramientoEquipoIngeniero?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<InclusionesSegurosEquiposIngenierosI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idInclusionSeguroEquipoIngeniero !== undefined) params = params.set('idInclusionSeguroEquipoIngeniero', idInclusionSeguroEquipoIngeniero.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idAseguramientoEquipoIngeniero !== undefined) params = params.set('idAseguramientoEquipoIngeniero', idAseguramientoEquipoIngeniero.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/inclusionesSeguroEquipoIngeniero/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as InclusionesSegurosEquiposIngenierosI[])
    );
  }

  //CREAR REGISTRO.
  addEngineerEquipmentInsuranceInclusion(registro: InclusionesSegurosEquiposIngenierosI): Observable<InclusionesSegurosEquiposIngenierosMsj> {
    return this.http.post<InclusionesSegurosEquiposIngenierosMsj>(`${this.baseUrl}/inclusionesSeguroEquipoIngeniero`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getEngineerEquipmentInsuranceInclusionbyId(idInclusionSeguroEquipoIngeniero: number): Observable<ResponseInclusionSeguroEquipoIngenieroDTO> {
    return this.http.get<ResponseInclusionSeguroEquipoIngenieroDTO>(`${this.baseUrl}/inclusionesSeguroEquipoIngeniero/${idInclusionSeguroEquipoIngeniero}`);
  }

  //MODIFICAR REGISTRO.
  updateEngineerEquipmentInsuranceInclusion(registro: InclusionesSegurosEquiposIngenierosI): Observable<InclusionesSegurosEquiposIngenierosMsj> {
    return this.http.put<InclusionesSegurosEquiposIngenierosMsj>(`${this.baseUrl}/inclusionesSeguroEquipoIngeniero`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteEngineerEquipmentInsuranceInclusion(idInclusionSeguroEquipoIngeniero: number): Observable<InclusionesSegurosEquiposIngenierosMsj> {
    return this.http.delete<InclusionesSegurosEquiposIngenierosMsj>(`${this.baseUrl}/inclusionesSeguroEquipoIngeniero/${idInclusionSeguroEquipoIngeniero}`);
  }

}
