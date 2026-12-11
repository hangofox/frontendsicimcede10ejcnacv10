import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ContratosProyeccionesSegurosInfraestructurasI, ContratosProyeccionesSegurosInfraestructurasMsj } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras.interface';
import { ResponseContratoProyeccionSeguroInfraestructuraDTO } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-seguros-infraestructuras/contratos-proyecciones-seguros-infraestructuras/responseContratoProyeccionSeguroInfraestructuraDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ContratosProyeccionesSegurosInfraestructurasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idContratoProyeccionSeguroInfraestructura?: number, keyword?: String, idProyeccionSeguroInfraestructura?: number): Observable<number> {
    let params = new HttpParams();
    if (idContratoProyeccionSeguroInfraestructura !== undefined) params = params.set('idContratoProyeccionSeguroInfraestructura', idContratoProyeccionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    return this.http.get<number>(`${this.baseUrl}/contratosProyeccionesSegurosinfraestructuras/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllInfrastructureInsuranceProjectionContracts(idContratoProyeccionSeguroInfraestructura?: number, keyword?: String, idProyeccionSeguroInfraestructura?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ContratosProyeccionesSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idContratoProyeccionSeguroInfraestructura !== undefined) params = params.set('idContratoProyeccionSeguroInfraestructura', idContratoProyeccionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ContratosProyeccionesSegurosInfraestructurasI[]>(`${this.baseUrl}/contratosProyeccionesSegurosinfraestructuras/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllInfrastructureInsuranceProjectionContractsPag(page: number = 0, size: number = 10, idContratoProyeccionSeguroInfraestructura?: number, keyword?: String, idProyeccionSeguroInfraestructura?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<ContratosProyeccionesSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idContratoProyeccionSeguroInfraestructura !== undefined) params = params.set('idContratoProyeccionSeguroInfraestructura', idContratoProyeccionSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSeguroInfraestructura !== undefined) params = params.set('idProyeccionSeguroInfraestructura', idProyeccionSeguroInfraestructura.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/contratosProyeccionesSegurosinfraestructuras/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ContratosProyeccionesSegurosInfraestructurasI[])
    );
  }

  //CREAR REGISTRO.
  addInfrastructureInsuranceProjectionContract(registro: ContratosProyeccionesSegurosInfraestructurasI): Observable<ContratosProyeccionesSegurosInfraestructurasMsj> {
    return this.http.post<ContratosProyeccionesSegurosInfraestructurasMsj>(`${this.baseUrl}/contratosProyeccionesSegurosinfraestructuras`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getInfrastructureInsuranceProjectionContractbyId(idContratoProyeccionSeguroInfraestructura: number): Observable<ResponseContratoProyeccionSeguroInfraestructuraDTO> {
    return this.http.get<ResponseContratoProyeccionSeguroInfraestructuraDTO>(`${this.baseUrl}/contratosProyeccionesSegurosinfraestructuras/${idContratoProyeccionSeguroInfraestructura}`);
  }

  //MODIFICAR REGISTRO.
  updateInfrastructureInsuranceProjectionContract(registro: ContratosProyeccionesSegurosInfraestructurasI): Observable<ContratosProyeccionesSegurosInfraestructurasMsj> {
    return this.http.put<ContratosProyeccionesSegurosInfraestructurasMsj>(`${this.baseUrl}/contratosProyeccionesSegurosinfraestructuras`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteInfrastructureInsuranceProjectionContract(idContratoProyeccionSeguroInfraestructura: number): Observable<ContratosProyeccionesSegurosInfraestructurasMsj> {
    return this.http.delete<ContratosProyeccionesSegurosInfraestructurasMsj>(`${this.baseUrl}/contratosProyeccionesSegurosinfraestructuras/${idContratoProyeccionSeguroInfraestructura}`);
  }

}
