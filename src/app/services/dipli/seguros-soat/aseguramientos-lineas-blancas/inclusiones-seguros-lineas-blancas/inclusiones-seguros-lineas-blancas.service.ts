import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { InclusionesSegurosLineasBlancasI, InclusionesSegurosLineasBlancasMsj } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/inclusiones-seguros-lineas-blancas/inclusiones-seguros-lineas-blancas.interface';
import { ResponseInclusionSeguroLineaBlancaDTO } from '../../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/inclusiones-seguros-lineas-blancas/responseInclusionSeguroLineaBlancaDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class InclusionesSegurosLineasBlancasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idInclusionSeguroLineaBlanca?: number, keyword?: String, idAseguramientoLineaBlanca?: number): Observable<number> {
    let params = new HttpParams();
    if (idInclusionSeguroLineaBlanca !== undefined) params = params.set('idInclusionSeguroLineaBlanca', idInclusionSeguroLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idAseguramientoLineaBlanca !== undefined) params = params.set('idAseguramientoLineaBlanca', idAseguramientoLineaBlanca.toString());
    return this.http.get<number>(`${this.baseUrl}/inclusionesSeguroLineaBlanca/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllWhiteGoodsInsuranceInclusions(idInclusionSeguroLineaBlanca?: number, keyword?: String, idAseguramientoLineaBlanca?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<InclusionesSegurosLineasBlancasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idInclusionSeguroLineaBlanca !== undefined) params = params.set('idInclusionSeguroLineaBlanca', idInclusionSeguroLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idAseguramientoLineaBlanca !== undefined) params = params.set('idAseguramientoLineaBlanca', idAseguramientoLineaBlanca.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<InclusionesSegurosLineasBlancasI[]>(`${this.baseUrl}/inclusionesSeguroLineaBlanca/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllWhiteGoodsInsuranceInclusionsPag(page: number = 0, size: number = 10, idInclusionSeguroLineaBlanca?: number, keyword?: String, idAseguramientoLineaBlanca?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<InclusionesSegurosLineasBlancasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idInclusionSeguroLineaBlanca !== undefined) params = params.set('idInclusionSeguroLineaBlanca', idInclusionSeguroLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idAseguramientoLineaBlanca !== undefined) params = params.set('idAseguramientoLineaBlanca', idAseguramientoLineaBlanca.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/inclusionesSeguroLineaBlanca/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as InclusionesSegurosLineasBlancasI[])
    );
  }

  //CREAR REGISTRO.
  addWhiteGoodsInsuranceInclusion(registro: InclusionesSegurosLineasBlancasI): Observable<InclusionesSegurosLineasBlancasMsj> {
    return this.http.post<InclusionesSegurosLineasBlancasMsj>(`${this.baseUrl}/inclusionesSeguroLineaBlanca`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getWhiteGoodsInsuranceInclusionbyId(idInclusionSeguroLineaBlanca: number): Observable<ResponseInclusionSeguroLineaBlancaDTO> {
    return this.http.get<ResponseInclusionSeguroLineaBlancaDTO>(`${this.baseUrl}/inclusionesSeguroLineaBlanca/${idInclusionSeguroLineaBlanca}`);
  }

  //MODIFICAR REGISTRO.
  updateWhiteGoodsInsuranceInclusion(registro: InclusionesSegurosLineasBlancasI): Observable<InclusionesSegurosLineasBlancasMsj> {
    return this.http.put<InclusionesSegurosLineasBlancasMsj>(`${this.baseUrl}/inclusionesSeguroLineaBlanca`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteWhiteGoodsInsuranceInclusion(idInclusionSeguroLineaBlanca: number): Observable<InclusionesSegurosLineasBlancasMsj> {
    return this.http.delete<InclusionesSegurosLineasBlancasMsj>(`${this.baseUrl}/inclusionesSeguroLineaBlanca/${idInclusionSeguroLineaBlanca}`);
  }

}
