import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { TiposResponsabilidadesContractualesI, TiposResponsabilidadesContractualesMsj } from '../../../interfaces/dipli/tipos-responsabilidades-contractuales/tipos-responsabilidades-contractuales.interface';
import { ResponseTipoResponsabilidadContractualDTO } from '../../../interfaces/dipli/tipos-responsabilidades-contractuales/responseTipoResponsabilidadContractualDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class TiposResponsabilidadesContractualesService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idTipoResponsabilidadContractual?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idTipoResponsabilidadContractual !== undefined) params = params.set('idTipoResponsabilidadContractual', idTipoResponsabilidadContractual.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/tiposResponsabilidadesContractuales/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllTypesOfContractualLiabilities(idTipoResponsabilidadContractual?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposResponsabilidadesContractualesI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idTipoResponsabilidadContractual !== undefined) params = params.set('idTipoResponsabilidadContractual', idTipoResponsabilidadContractual.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<TiposResponsabilidadesContractualesI[]>(`${this.baseUrl}/tiposResponsabilidadesContractuales/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllTypesOfContractualLiabilitiesPag(page: number = 0, size: number = 10, idTipoResponsabilidadContractual?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposResponsabilidadesContractualesI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idTipoResponsabilidadContractual !== undefined) params = params.set('idTipoResponsabilidadContractual', idTipoResponsabilidadContractual.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/tiposResponsabilidadesContractuales/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as TiposResponsabilidadesContractualesI[])
    );
  }

  //CREAR REGISTRO.
  addTypeOfContractualLiability(registro: TiposResponsabilidadesContractualesI): Observable<TiposResponsabilidadesContractualesMsj> {
    return this.http.post<TiposResponsabilidadesContractualesMsj>(`${this.baseUrl}/tiposResponsabilidadesContractuales`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getTypeOfContractualLiabilitybyId(idTipoResponsabilidadContractual: number): Observable<ResponseTipoResponsabilidadContractualDTO> {
    return this.http.get<ResponseTipoResponsabilidadContractualDTO>(`${this.baseUrl}/tiposResponsabilidadesContractuales/${idTipoResponsabilidadContractual}`);
  }

  //MODIFICAR REGISTRO.
  updateTypeOfContractualLiability(registro: TiposResponsabilidadesContractualesI): Observable<TiposResponsabilidadesContractualesMsj> {
    return this.http.put<TiposResponsabilidadesContractualesMsj>(`${this.baseUrl}/tiposResponsabilidadesContractuales`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteTypeOfContractualLiability(idTipoResponsabilidadContractual: number): Observable<TiposResponsabilidadesContractualesMsj> {
    return this.http.delete<TiposResponsabilidadesContractualesMsj>(`${this.baseUrl}/tiposResponsabilidadesContractuales/${idTipoResponsabilidadContractual}`);
  }

}
