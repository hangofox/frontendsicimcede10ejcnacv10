import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { AseguramientosLineasBlancasI, AseguramientosLineasBlancasMsj } from '../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/aseguramientos-lineas-blancas.interface';
import { ResponseAseguramientoLineaBlancaDTO } from '../../../../interfaces/dipli/seguros-soat/aseguramientos-lineas-blancas/responseAseguramientoLineaBlancaDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class AseguramientosLineasBlancasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idAseguramientoLineaBlanca?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idAseguramientoLineaBlanca !== undefined) params = params.set('idAseguramientoLineaBlanca', idAseguramientoLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/aseguramientosLineasBlancas/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllWhiteGoodsInsurances(idAseguramientoLineaBlanca?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<AseguramientosLineasBlancasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idAseguramientoLineaBlanca !== undefined) params = params.set('idAseguramientoLineaBlanca', idAseguramientoLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<AseguramientosLineasBlancasI[]>(`${this.baseUrl}/aseguramientosLineasBlancas/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllWhiteGoodsInsurancesPag(page: number = 0, size: number = 10, idAseguramientoLineaBlanca?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<AseguramientosLineasBlancasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idAseguramientoLineaBlanca !== undefined) params = params.set('idAseguramientoLineaBlanca', idAseguramientoLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/aseguramientosLineasBlancas/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as AseguramientosLineasBlancasI[])
    );
  }

  //CREAR REGISTRO.
  addWhiteGoodsInsurance(registro: AseguramientosLineasBlancasI): Observable<AseguramientosLineasBlancasMsj> {
    return this.http.post<AseguramientosLineasBlancasMsj>(`${this.baseUrl}/aseguramientosLineasBlancas`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getWhiteGoodsInsurancebyId(idAseguramientoLineaBlanca: number): Observable<ResponseAseguramientoLineaBlancaDTO> {
    return this.http.get<ResponseAseguramientoLineaBlancaDTO>(`${this.baseUrl}/aseguramientosLineasBlancas/${idAseguramientoLineaBlanca}`);
  }

  //MODIFICAR REGISTRO.
  updateWhiteGoodsInsurance(registro: AseguramientosLineasBlancasI): Observable<AseguramientosLineasBlancasMsj> {
    return this.http.put<AseguramientosLineasBlancasMsj>(`${this.baseUrl}/aseguramientosLineasBlancas`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteWhiteGoodsInsurance(idAseguramientoLineaBlanca: number): Observable<AseguramientosLineasBlancasMsj> {
    return this.http.delete<AseguramientosLineasBlancasMsj>(`${this.baseUrl}/aseguramientosLineasBlancas/${idAseguramientoLineaBlanca}`);
  }

}
