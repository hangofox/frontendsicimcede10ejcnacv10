import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ProyeccionesSoatsLineasBlancasI, ProyeccionesSoatsLineasBlancasMsj } from '../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/proyecciones-soats-lineas-blancas.interface';
import { ResponseProyeccionSoatLineaBlancaDTO } from '../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/responseProyeccionSoatLineaBlancaDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class ProyeccionesSoatsLineasBlancasService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idProyeccionSoatLineaBlanca?: number, keyword?: String): Observable<number> {
    let params = new HttpParams();
    if (idProyeccionSoatLineaBlanca !== undefined) params = params.set('idProyeccionSoatLineaBlanca', idProyeccionSoatLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    return this.http.get<number>(`${this.baseUrl}/proyeccionesSoatsLineasBlancas/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllWhiteGoodsSoatProjections(idProyeccionSoatLineaBlanca?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesSoatsLineasBlancasI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idProyeccionSoatLineaBlanca !== undefined) params = params.set('idProyeccionSoatLineaBlanca', idProyeccionSoatLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<ProyeccionesSoatsLineasBlancasI[]>(`${this.baseUrl}/proyeccionesSoatsLineasBlancas/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllWhiteGoodsSoatProjectionsPag(page: number = 0, size: number = 10, idProyeccionSoatLineaBlanca?: number, keyword?: String, orderBy?: String, orderMode: String = 'ASC'): Observable<ProyeccionesSoatsLineasBlancasI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idProyeccionSoatLineaBlanca !== undefined) params = params.set('idProyeccionSoatLineaBlanca', idProyeccionSoatLineaBlanca.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/proyeccionesSoatsLineasBlancas/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as ProyeccionesSoatsLineasBlancasI[])
    );
  }

  //CREAR REGISTRO.
  addWhiteGoodsSoatProjection(registro: ProyeccionesSoatsLineasBlancasI): Observable<ProyeccionesSoatsLineasBlancasMsj> {
    return this.http.post<ProyeccionesSoatsLineasBlancasMsj>(`${this.baseUrl}/proyeccionesSoatsLineasBlancas`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getWhiteGoodsSoatProjectionbyId(idProyeccionSoatLineaBlanca: number): Observable<ResponseProyeccionSoatLineaBlancaDTO> {
    return this.http.get<ResponseProyeccionSoatLineaBlancaDTO>(`${this.baseUrl}/proyeccionesSoatsLineasBlancas/${idProyeccionSoatLineaBlanca}`);
  }

  //MODIFICAR REGISTRO.
  updateWhiteGoodsSoatProjection(registro: ProyeccionesSoatsLineasBlancasI): Observable<ProyeccionesSoatsLineasBlancasMsj> {
    return this.http.put<ProyeccionesSoatsLineasBlancasMsj>(`${this.baseUrl}/proyeccionesSoatsLineasBlancas`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteWhiteGoodsSoatProjection(idProyeccionSoatLineaBlanca: number): Observable<ProyeccionesSoatsLineasBlancasMsj> {
    return this.http.delete<ProyeccionesSoatsLineasBlancasMsj>(`${this.baseUrl}/proyeccionesSoatsLineasBlancas/${idProyeccionSoatLineaBlanca}`);
  }

}
