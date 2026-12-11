import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { AseguradorasI } from '../../../interfaces/seguros/seguros.interface';
import { ResponseAseguradoraDTO } from '../../../interfaces/seguros/aseguradoras/responseAseguradoraDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class AseguradorasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idAseguradora?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idAseguradora !== undefined) params = params.set('idAseguradora', idAseguradora.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/aseguradoras/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllInsurers(idAseguradora?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<AseguradorasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idAseguradora !== undefined) params = params.set('idAseguradora', idAseguradora.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<AseguradorasI[]>(`${this.baseUrl}/aseguradoras/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllInsurersPag(page: number = 0, size: number = 10, idAseguradora?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<AseguradorasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idAseguradora !== undefined) params = params.set('idAseguradora', idAseguradora.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/aseguradoras/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as AseguradorasI[])
    );
  }

  //CONSULTAR REGISTRO POR ID.
  getInsurerbyId(idAseguradora: number): Observable<ResponseAseguradoraDTO> {
    return this.http.get<ResponseAseguradoraDTO>(`${this.baseUrl}/aseguradoras/${idAseguradora}`);
  }

}
