import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DocumentacionAnexaCotizProySoatsLinBlancI, DocumentacionAnexaCotizProySoatsLinBlancMsj } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/documentacion-anexa-cotiz-proy-soats-lin-blanc/documentacion-anexa-cotiz-proy-soats-lin-blanc.interface';
import { ResponseDocumentacionAnexaCotizProySoatLinBlancDTO } from '../../../../../interfaces/dipli/seguros-soat/proyecciones-soats-lineas-blancas/documentacion-anexa-cotiz-proy-soats-lin-blanc/responseDocumentacionAnexaCotizProySoatLinBlancDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class DocumentacionAnexaCotizProySoatsLinBlancService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idDocumentacionAnexaCotizProySoatLinBlanc?: number, keyword?: String, idProyeccionSoatLineaBlanca?: number): Observable<number> {
    let params = new HttpParams();
    if (idDocumentacionAnexaCotizProySoatLinBlanc !== undefined) params = params.set('idDocumentacionAnexaCotizProySoatLinBlanc', idDocumentacionAnexaCotizProySoatLinBlanc.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSoatLineaBlanca !== undefined) params = params.set('idProyeccionSoatLineaBlanca', idProyeccionSoatLineaBlanca.toString());
    return this.http.get<number>(`${this.baseUrl}/documentacionAnexasCotizProySoatLinBlanc/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllWhiteGoodsSoatProjectionQuotationDocuments(idDocumentacionAnexaCotizProySoatLinBlanc?: number, keyword?: String, idProyeccionSoatLineaBlanca?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<DocumentacionAnexaCotizProySoatsLinBlancI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idDocumentacionAnexaCotizProySoatLinBlanc !== undefined) params = params.set('idDocumentacionAnexaCotizProySoatLinBlanc', idDocumentacionAnexaCotizProySoatLinBlanc.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSoatLineaBlanca !== undefined) params = params.set('idProyeccionSoatLineaBlanca', idProyeccionSoatLineaBlanca.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<DocumentacionAnexaCotizProySoatsLinBlancI[]>(`${this.baseUrl}/documentacionAnexasCotizProySoatLinBlanc/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllWhiteGoodsSoatProjectionQuotationDocumentsPag(page: number = 0, size: number = 10, idDocumentacionAnexaCotizProySoatLinBlanc?: number, keyword?: String, idProyeccionSoatLineaBlanca?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<DocumentacionAnexaCotizProySoatsLinBlancI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idDocumentacionAnexaCotizProySoatLinBlanc !== undefined) params = params.set('idDocumentacionAnexaCotizProySoatLinBlanc', idDocumentacionAnexaCotizProySoatLinBlanc.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionSoatLineaBlanca !== undefined) params = params.set('idProyeccionSoatLineaBlanca', idProyeccionSoatLineaBlanca.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/documentacionAnexasCotizProySoatLinBlanc/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as DocumentacionAnexaCotizProySoatsLinBlancI[])
    );
  }

  //CREAR REGISTRO.
  addWhiteGoodsSoatProjectionQuotationDocument(registro: DocumentacionAnexaCotizProySoatsLinBlancI): Observable<DocumentacionAnexaCotizProySoatsLinBlancMsj> {
    return this.http.post<DocumentacionAnexaCotizProySoatsLinBlancMsj>(`${this.baseUrl}/documentacionAnexasCotizProySoatLinBlanc`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getWhiteGoodsSoatProjectionQuotationDocumentbyId(idDocumentacionAnexaCotizProySoatLinBlanc: number): Observable<ResponseDocumentacionAnexaCotizProySoatLinBlancDTO> {
    return this.http.get<ResponseDocumentacionAnexaCotizProySoatLinBlancDTO>(`${this.baseUrl}/documentacionAnexasCotizProySoatLinBlanc/${idDocumentacionAnexaCotizProySoatLinBlanc}`);
  }

  //MODIFICAR REGISTRO.
  updateWhiteGoodsSoatProjectionQuotationDocument(registro: DocumentacionAnexaCotizProySoatsLinBlancI): Observable<DocumentacionAnexaCotizProySoatsLinBlancMsj> {
    return this.http.put<DocumentacionAnexaCotizProySoatsLinBlancMsj>(`${this.baseUrl}/documentacionAnexasCotizProySoatLinBlanc`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteWhiteGoodsSoatProjectionQuotationDocument(idDocumentacionAnexaCotizProySoatLinBlanc: number): Observable<DocumentacionAnexaCotizProySoatsLinBlancMsj> {
    return this.http.delete<DocumentacionAnexaCotizProySoatsLinBlancMsj>(`${this.baseUrl}/documentacionAnexasCotizProySoatLinBlanc/${idDocumentacionAnexaCotizProySoatLinBlanc}`);
  }

}
