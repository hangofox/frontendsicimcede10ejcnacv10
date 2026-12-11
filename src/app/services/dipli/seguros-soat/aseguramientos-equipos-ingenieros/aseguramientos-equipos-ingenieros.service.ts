import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { AseguramientosEquiposIngenierosI, AseguramientosEquiposIngenierosMsj } from '../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/aseguramientos-equipos-ingenieros.interface';
import { ResponseAseguramientoEquipoIngenieroDTO } from '../../../../interfaces/dipli/seguros-soat/aseguramientos-equipos-ingenieros/responseAseguramientoEquipoIngenieroDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class AseguramientosEquiposIngenierosService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idAseguramientoEquipoIngeniero?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idAseguramientoEquipoIngeniero !== undefined) params = params.set('idAseguramientoEquipoIngeniero', idAseguramientoEquipoIngeniero.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/aseguramientosEquiposIngenieros/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllEngineerEquipmentInsurances(idAseguramientoEquipoIngeniero?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<AseguramientosEquiposIngenierosI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idAseguramientoEquipoIngeniero !== undefined) params = params.set('idAseguramientoEquipoIngeniero', idAseguramientoEquipoIngeniero.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<AseguramientosEquiposIngenierosI[]>(`${this.baseUrl}/aseguramientosEquiposIngenieros/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllEngineerEquipmentInsurancesPag(page: number = 0, size: number = 10, idAseguramientoEquipoIngeniero?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<AseguramientosEquiposIngenierosI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idAseguramientoEquipoIngeniero !== undefined) params = params.set('idAseguramientoEquipoIngeniero', idAseguramientoEquipoIngeniero.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/aseguramientosEquiposIngenieros/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as AseguramientosEquiposIngenierosI[])
    );
  }

  //CREAR REGISTRO.
  addEngineerEquipmentInsurance(registro: AseguramientosEquiposIngenierosI): Observable<AseguramientosEquiposIngenierosMsj> {
    return this.http.post<AseguramientosEquiposIngenierosMsj>(`${this.baseUrl}/aseguramientosEquiposIngenieros`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getEngineerEquipmentInsurancebyId(idAseguramientoEquipoIngeniero: number): Observable<ResponseAseguramientoEquipoIngenieroDTO> {
    return this.http.get<ResponseAseguramientoEquipoIngenieroDTO>(`${this.baseUrl}/aseguramientosEquiposIngenieros/${idAseguramientoEquipoIngeniero}`);
  }

  //MODIFICAR REGISTRO.
  updateEngineerEquipmentInsurance(registro: AseguramientosEquiposIngenierosI): Observable<AseguramientosEquiposIngenierosMsj> {
    return this.http.put<AseguramientosEquiposIngenierosMsj>(`${this.baseUrl}/aseguramientosEquiposIngenieros`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteEngineerEquipmentInsurance(idAseguramientoEquipoIngeniero: number): Observable<AseguramientosEquiposIngenierosMsj> {
    return this.http.delete<AseguramientosEquiposIngenierosMsj>(`${this.baseUrl}/aseguramientosEquiposIngenieros/${idAseguramientoEquipoIngeniero}`);
  }

}
