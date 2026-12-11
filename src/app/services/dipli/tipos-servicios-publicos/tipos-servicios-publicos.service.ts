import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { TiposServiciosPublicosI, TiposServiciosPublicosMsj } from '../../../interfaces/dipli/tipos-servicios-publicos/tipos-servicios-publicos.interface';
import { ResponseTipoServicioPublicoDTO } from '../../../interfaces/dipli/tipos-servicios-publicos/responseTipoServicioPublicoDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class TiposServiciosPublicosService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idTipoServicioPublico?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idTipoServicioPublico !== undefined) params = params.set('idTipoServicioPublico', idTipoServicioPublico.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/tiposServiciosPublicos/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllTypesOfPublicServices(idTipoServicioPublico?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposServiciosPublicosI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idTipoServicioPublico !== undefined) params = params.set('idTipoServicioPublico', idTipoServicioPublico.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<TiposServiciosPublicosI[]>(`${this.baseUrl}/tiposServiciosPublicos/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllTypesOfPublicServicesPag(page: number = 0, size: number = 10, idTipoServicioPublico?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposServiciosPublicosI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idTipoServicioPublico !== undefined) params = params.set('idTipoServicioPublico', idTipoServicioPublico.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/tiposServiciosPublicos/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as TiposServiciosPublicosI[])
    );
  }

  //CREAR REGISTRO.
  addTypeOfPublicService(registro: TiposServiciosPublicosI): Observable<TiposServiciosPublicosMsj> {
    return this.http.post<TiposServiciosPublicosMsj>(`${this.baseUrl}/tiposServiciosPublicos`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getTypeOfPublicServicebyId(idTipoServicioPublico: number): Observable<ResponseTipoServicioPublicoDTO> {
    return this.http.get<ResponseTipoServicioPublicoDTO>(`${this.baseUrl}/tiposServiciosPublicos/${idTipoServicioPublico}`);
  }

  //MODIFICAR REGISTRO.
  updateTypeOfPublicService(registro: TiposServiciosPublicosI): Observable<TiposServiciosPublicosMsj> {
    return this.http.put<TiposServiciosPublicosMsj>(`${this.baseUrl}/tiposServiciosPublicos`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteTypeOfPublicService(idTipoServicioPublico: number): Observable<TiposServiciosPublicosMsj> {
    return this.http.delete<TiposServiciosPublicosMsj>(`${this.baseUrl}/tiposServiciosPublicos/${idTipoServicioPublico}`);
  }

}
