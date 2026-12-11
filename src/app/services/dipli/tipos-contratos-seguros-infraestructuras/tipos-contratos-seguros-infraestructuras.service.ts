import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { TiposContratosSegurosInfraestructurasI, TiposContratosSegurosInfraestructurasMsj } from '../../../interfaces/dipli/tipos-contratos-seguros-infraestructuras/tipos-contratos-seguros-infraestructuras.interface';
import { ResponseTipoContratoSeguroInfraestructuraDTO } from '../../../interfaces/dipli/tipos-contratos-seguros-infraestructuras/responseTipoContratoSeguroInfraestructuraDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class TiposContratosSegurosInfraestructurasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idTipoContratoSeguroInfraestructura?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idTipoContratoSeguroInfraestructura !== undefined) params = params.set('idTipoContratoSeguroInfraestructura', idTipoContratoSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/tiposContratosSegurosInfraestructuras/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllTypesOfInfrastructureInsuranceContracts(idTipoContratoSeguroInfraestructura?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposContratosSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idTipoContratoSeguroInfraestructura !== undefined) params = params.set('idTipoContratoSeguroInfraestructura', idTipoContratoSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<TiposContratosSegurosInfraestructurasI[]>(`${this.baseUrl}/tiposContratosSegurosInfraestructuras/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllTypesOfInfrastructureInsuranceContractsPag(page: number = 0, size: number = 10, idTipoContratoSeguroInfraestructura?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposContratosSegurosInfraestructurasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idTipoContratoSeguroInfraestructura !== undefined) params = params.set('idTipoContratoSeguroInfraestructura', idTipoContratoSeguroInfraestructura.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/tiposContratosSegurosInfraestructuras/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as TiposContratosSegurosInfraestructurasI[])
    );
  }

  //CREAR REGISTRO.
  addTypeOfInfrastructureInsuranceContract(registro: TiposContratosSegurosInfraestructurasI): Observable<TiposContratosSegurosInfraestructurasMsj> {
    return this.http.post<TiposContratosSegurosInfraestructurasMsj>(`${this.baseUrl}/tiposContratosSegurosInfraestructuras`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getTypeOfInfrastructureInsuranceContractbyId(idTipoContratoSeguroInfraestructura: number): Observable<ResponseTipoContratoSeguroInfraestructuraDTO> {
    return this.http.get<ResponseTipoContratoSeguroInfraestructuraDTO>(`${this.baseUrl}/tiposContratosSegurosInfraestructuras/${idTipoContratoSeguroInfraestructura}`);
  }

  //MODIFICAR REGISTRO.
  updateTypeOfInfrastructureInsuranceContract(registro: TiposContratosSegurosInfraestructurasI): Observable<TiposContratosSegurosInfraestructurasMsj> {
    return this.http.put<TiposContratosSegurosInfraestructurasMsj>(`${this.baseUrl}/tiposContratosSegurosInfraestructuras`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteTypeOfInfrastructureInsuranceContract(idTipoContratoSeguroInfraestructura: number): Observable<TiposContratosSegurosInfraestructurasMsj> {
    return this.http.delete<TiposContratosSegurosInfraestructurasMsj>(`${this.baseUrl}/tiposContratosSegurosInfraestructuras/${idTipoContratoSeguroInfraestructura}`);
  }

}
