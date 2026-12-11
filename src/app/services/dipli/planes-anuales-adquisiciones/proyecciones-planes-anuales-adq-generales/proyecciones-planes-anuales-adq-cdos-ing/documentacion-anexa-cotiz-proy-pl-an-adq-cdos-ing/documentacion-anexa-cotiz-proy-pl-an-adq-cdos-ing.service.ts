import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DocumentacionAnexaCotizProyPlAnAdqCdosIngI, DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing.interface';
import { ResponseDocumentacionAnexaCotizProyPlAnAdqCdoIngDTO } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-cdos-ing/documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing/responseDocumentacionAnexaCotizProyPlAnAdqCdoIngDTO.interface';

@Injectable({
  providedIn: 'root'
})
export class DocumentacionAnexaCotizProyPlAnAdqCdosIngService {

  //SI EL PROYECTO SE DESPLIEGA EN DESARROLLO ASIGNA LA IP DEL SERVIDOR DE DESARROLLO, SI EL PROYECTO SE DESPLIEGA EN PRUEBAS O PRODUCCIÓN TRAE LA IP DEL SERVIDOR DE PRUEBAS O PRODUCCIÓN:
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  //CONTADORES DE REGISTROS FILTRADOS.
  findCountTotalRegisters(idDocumentacionAnexaCotizProyPlAnAdqCdoIng?: number, keyword?: String, idProyeccionPlanAnualAdqCdoIng?: number): Observable<number> {
    let params = new HttpParams();
    if (idDocumentacionAnexaCotizProyPlAnAdqCdoIng !== undefined) params = params.set('idDocumentacionAnexaCotizProyPlAnAdqCdoIng', idDocumentacionAnexaCotizProyPlAnAdqCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqCdoIng !== undefined) params = params.set('idProyeccionPlanAnualAdqCdoIng', idProyeccionPlanAnualAdqCdoIng.toString());
    return this.http.get<number>(`${this.baseUrl}/documentacionAnexasCotizProyPlAnAdqCdoIng/count`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS SIN PAGINACIÓN.
  findAllEngineerCommandProjectionQuotationDocuments(idDocumentacionAnexaCotizProyPlAnAdqCdoIng?: number, keyword?: String, idProyeccionPlanAnualAdqCdoIng?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<DocumentacionAnexaCotizProyPlAnAdqCdosIngI[]> {
    let params = new HttpParams().set('orderMode', orderMode.toString());
    if (idDocumentacionAnexaCotizProyPlAnAdqCdoIng !== undefined) params = params.set('idDocumentacionAnexaCotizProyPlAnAdqCdoIng', idDocumentacionAnexaCotizProyPlAnAdqCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqCdoIng !== undefined) params = params.set('idProyeccionPlanAnualAdqCdoIng', idProyeccionPlanAnualAdqCdoIng.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<DocumentacionAnexaCotizProyPlAnAdqCdosIngI[]>(`${this.baseUrl}/documentacionAnexasCotizProyPlAnAdqCdoIng/lista`, { params });
  }

  //LISTADO DE REGISTROS FILTRADOS CON PAGINACIÓN.
  findAllEngineerCommandProjectionQuotationDocumentsPag(page: number = 0, size: number = 10, idDocumentacionAnexaCotizProyPlAnAdqCdoIng?: number, keyword?: String, idProyeccionPlanAnualAdqCdoIng?: number, orderBy?: String, orderMode: String = 'ASC'): Observable<DocumentacionAnexaCotizProyPlAnAdqCdosIngI[]> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString()).set('orderMode', orderMode.toString());
    if (idDocumentacionAnexaCotizProyPlAnAdqCdoIng !== undefined) params = params.set('idDocumentacionAnexaCotizProyPlAnAdqCdoIng', idDocumentacionAnexaCotizProyPlAnAdqCdoIng.toString());
    if (keyword) params = params.set('keyword', keyword.toString());
    if (idProyeccionPlanAnualAdqCdoIng !== undefined) params = params.set('idProyeccionPlanAnualAdqCdoIng', idProyeccionPlanAnualAdqCdoIng.toString());
    if (orderBy) params = params.set('orderBy', orderBy.toString());
    return this.http.get<any>(`${this.baseUrl}/documentacionAnexasCotizProyPlAnAdqCdoIng/listaPag`, { params }).pipe(
      map((slice: any) => slice.content as DocumentacionAnexaCotizProyPlAnAdqCdosIngI[])
    );
  }

  //CREAR REGISTRO.
  addEngineerCommandProjectionQuotationDocument(registro: DocumentacionAnexaCotizProyPlAnAdqCdosIngI): Observable<DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj> {
    return this.http.post<DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj>(`${this.baseUrl}/documentacionAnexasCotizProyPlAnAdqCdoIng`, registro);
  }

  //CONSULTAR REGISTRO POR ID.
  getEngineerCommandProjectionQuotationDocumentbyId(idDocumentacionAnexaCotizProyPlAnAdqCdoIng: number): Observable<ResponseDocumentacionAnexaCotizProyPlAnAdqCdoIngDTO> {
    return this.http.get<ResponseDocumentacionAnexaCotizProyPlAnAdqCdoIngDTO>(`${this.baseUrl}/documentacionAnexasCotizProyPlAnAdqCdoIng/${idDocumentacionAnexaCotizProyPlAnAdqCdoIng}`);
  }

  //MODIFICAR REGISTRO.
  updateEngineerCommandProjectionQuotationDocument(registro: DocumentacionAnexaCotizProyPlAnAdqCdosIngI): Observable<DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj> {
    return this.http.put<DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj>(`${this.baseUrl}/documentacionAnexasCotizProyPlAnAdqCdoIng`, registro);
  }

  //ELIMINAR REGISTRO.
  deleteEngineerCommandProjectionQuotationDocument(idDocumentacionAnexaCotizProyPlAnAdqCdoIng: number): Observable<DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj> {
    return this.http.delete<DocumentacionAnexaCotizProyPlAnAdqCdosIngMsj>(`${this.baseUrl}/documentacionAnexasCotizProyPlAnAdqCdoIng/${idDocumentacionAnexaCotizProyPlAnAdqCdoIng}`);
  }

}
