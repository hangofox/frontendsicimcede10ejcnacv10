import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { TiposMantenimientosPozosI, TiposMantenimientosPozosMsj } from '../../../interfaces/dipli/tipos-mantenimientos-pozos/tipos-mantenimientos-pozos.interface';
import { ResponseTipoMantenimientoPozoDTO } from '../../../interfaces/dipli/tipos-mantenimientos-pozos/responseTipoMantenimientoPozoDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class TiposMantenimientosPozosService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idTipoMantenimientoPozo?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idTipoMantenimientoPozo !== undefined) params = params.set('idTipoMantenimientoPozo', idTipoMantenimientoPozo.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/tiposMantenimientosPozos/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllTypesOfWellMaintenance(idTipoMantenimientoPozo?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposMantenimientosPozosI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idTipoMantenimientoPozo !== undefined) params = params.set('idTipoMantenimientoPozo', idTipoMantenimientoPozo.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<TiposMantenimientosPozosI[]>(`${this.baseUrl}/tiposMantenimientosPozos/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllTypesOfWellMaintenancePag(page: number = 0, size: number = 10, idTipoMantenimientoPozo?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<TiposMantenimientosPozosI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idTipoMantenimientoPozo !== undefined) params = params.set('idTipoMantenimientoPozo', idTipoMantenimientoPozo.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/tiposMantenimientosPozos/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as TiposMantenimientosPozosI[])
    );
  }

  //CREAR REGISTRO.
  addTypeOfWellMaintenance(registro: TiposMantenimientosPozosI): Observable<TiposMantenimientosPozosMsj> {
    return this.http.post<TiposMantenimientosPozosMsj>(`${this.baseUrl}/tiposMantenimientosPozos`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getTypeOfWellMaintenancebyId(idTipoMantenimientoPozo: number): Observable<ResponseTipoMantenimientoPozoDTO> {
    return this.http.get<ResponseTipoMantenimientoPozoDTO>(`${this.baseUrl}/tiposMantenimientosPozos/${idTipoMantenimientoPozo}`);
  }

  //MODIFICAR REGISTRO.
  updateTypeOfWellMaintenance(registro: TiposMantenimientosPozosI): Observable<TiposMantenimientosPozosMsj> {
    return this.http.put<TiposMantenimientosPozosMsj>(`${this.baseUrl}/tiposMantenimientosPozos`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteTypeOfWellMaintenance(idTipoMantenimientoPozo: number): Observable<TiposMantenimientosPozosMsj> {
    return this.http.delete<TiposMantenimientosPozosMsj>(`${this.baseUrl}/tiposMantenimientosPozos/${idTipoMantenimientoPozo}`);
  }

}
