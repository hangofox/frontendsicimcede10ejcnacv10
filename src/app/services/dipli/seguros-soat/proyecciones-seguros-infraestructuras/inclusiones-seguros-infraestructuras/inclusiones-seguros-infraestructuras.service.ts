import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { InclusionesSegurosInfraestructurasI, InclusionesSegurosInfraestructurasMsj } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/inclusiones-seguros-infraestructuras/inclusiones-seguros-infraestructuras.interface';
import { ResponseInclusionSeguroInfraestructuraDTO } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/inclusiones-seguros-infraestructuras/responseInclusionSeguroInfraestructuraDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class InclusionesSegurosInfraestructurasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idInclusionSeguroInfraestructura?: number, keyword?: String, idProyeccionSeguroInfraestructura?: number): Observable<number> {
    let params = new HttpParams();
    if (idInclusionSeguroInfraestructura !== undefined) params = params.set('idInclusionSeguroInfraestructura', idInclusionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    return this.http.get<number>(`${this.baseUrl}/inclusionesSeguroInfraestructura/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllInfrastructureInsuranceInclusions(idInclusionSeguroInfraestructura?: number, keyword?: String, idProyeccionSeguroInfraestructura?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<InclusionesSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idInclusionSeguroInfraestructura !== undefined) params = params.set('idInclusionSeguroInfraestructura', idInclusionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<InclusionesSegurosInfraestructurasI[]>(`${this.baseUrl}/inclusionesSeguroInfraestructura/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllInfrastructureInsuranceInclusionsPag(page: number = 0, size: number = 10, idInclusionSeguroInfraestructura?: number, keyword?: String, idProyeccionSeguroInfraestructura?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<InclusionesSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idInclusionSeguroInfraestructura !== undefined) params = params.set('idInclusionSeguroInfraestructura', idInclusionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/inclusionesSeguroInfraestructura/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as InclusionesSegurosInfraestructurasI[])
    );
  }

  //CREAR REGISTRO.
  addInfrastructureInsuranceInclusion(registro: InclusionesSegurosInfraestructurasI): Observable<InclusionesSegurosInfraestructurasMsj> {
    return this.http.post<InclusionesSegurosInfraestructurasMsj>(`${this.baseUrl}/inclusionesSeguroInfraestructura`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getInfrastructureInsuranceInclusionbyId(idInclusionSeguroInfraestructura: number): Observable<ResponseInclusionSeguroInfraestructuraDTO> {
    return this.http.get<ResponseInclusionSeguroInfraestructuraDTO>(`${this.baseUrl}/inclusionesSeguroInfraestructura/${idInclusionSeguroInfraestructura}`);
  }

  //MODIFICAR REGISTRO.
  updateInfrastructureInsuranceInclusion(registro: InclusionesSegurosInfraestructurasI): Observable<InclusionesSegurosInfraestructurasMsj> {
    return this.http.put<InclusionesSegurosInfraestructurasMsj>(`${this.baseUrl}/inclusionesSeguroInfraestructura`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteInfrastructureInsuranceInclusion(idInclusionSeguroInfraestructura: number): Observable<InclusionesSegurosInfraestructurasMsj> {
    return this.http.delete<InclusionesSegurosInfraestructurasMsj>(`${this.baseUrl}/inclusionesSeguroInfraestructura/${idInclusionSeguroInfraestructura}`);
  }

}
