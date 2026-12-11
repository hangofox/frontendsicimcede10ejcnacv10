import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesSegurosInfraestructurasI, ProyeccionesSegurosInfraestructurasMsj } from '../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/proyecciones-seguros-infraestructuras.interface';
import { ResponseProyeccionSeguroInfraestructuraDTO } from '../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/responseProyeccionSeguroInfraestructuraDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesSegurosInfraestructurasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionSeguroInfraestructura?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesSegurosInfraestructuras/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllInfrastructureInsuranceProjections(idProyeccionSeguroInfraestructura?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesSegurosInfraestructurasI[]>(`${this.baseUrl}/proyeccionesSegurosInfraestructuras/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllInfrastructureInsuranceProjectionsPag(page: number = 0, size: number = 10, idProyeccionSeguroInfraestructura?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesSegurosInfraestructuras/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesSegurosInfraestructurasI[])
    );
  }

  //CREAR REGISTRO.
  addInfrastructureInsuranceProjection(registro: ProyeccionesSegurosInfraestructurasI): Observable<ProyeccionesSegurosInfraestructurasMsj> {
    return this.http.post<ProyeccionesSegurosInfraestructurasMsj>(`${this.baseUrl}/proyeccionesSegurosInfraestructuras`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getInfrastructureInsuranceProjectionbyId(idProyeccionSeguroInfraestructura: number): Observable<ResponseProyeccionSeguroInfraestructuraDTO> {
    return this.http.get<ResponseProyeccionSeguroInfraestructuraDTO>(`${this.baseUrl}/proyeccionesSegurosInfraestructuras/${idProyeccionSeguroInfraestructura}`);
  }

  //MODIFICAR REGISTRO.
  updateInfrastructureInsuranceProjection(registro: ProyeccionesSegurosInfraestructurasI): Observable<ProyeccionesSegurosInfraestructurasMsj> {
    return this.http.put<ProyeccionesSegurosInfraestructurasMsj>(`${this.baseUrl}/proyeccionesSegurosInfraestructuras`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteInfrastructureInsuranceProjection(idProyeccionSeguroInfraestructura: number): Observable<ProyeccionesSegurosInfraestructurasMsj> {
    return this.http.delete<ProyeccionesSegurosInfraestructurasMsj>(`${this.baseUrl}/proyeccionesSegurosInfraestructuras/${idProyeccionSeguroInfraestructura}`);
  }

}
