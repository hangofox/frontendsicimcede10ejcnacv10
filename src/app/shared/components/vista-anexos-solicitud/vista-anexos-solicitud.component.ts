import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, from, Observable, of, Subscription } from 'rxjs';
import { catchError, concatMap, map, shareReplay } from 'rxjs/operators';

import { SolicitudesInfraestructurasI } from '../../../interfaces/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/solicitudes-infraestructuras.interface';
import { HistorialIntegrantesSolicInfraestI } from '../../../interfaces/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/historial-integrantes-solic-infraest/historial-integrantes-solic-infraest.interface';
import { GerentesProyectosSolicInfraestI } from '../../../interfaces/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/gerentes-proyectos-solic-infraest/gerentes-proyectos-solic-infraest.interface';
import { InformacionFinancieraSolicInfraestI } from '../../../interfaces/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/informacion-financiera-solic-infraest/informacion-financiera-solic-infraest.interface';
import { DocumentacionAnexaSolicInfraestI } from '../../../interfaces/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/documentacion-anex-solic-infraest/documentacion-anex-solic-infraest.interface';
import { FotografiasAnexasSolicInfraestI } from '../../../interfaces/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/fot-anex-solic-infraest/fot-anex-solic-infraest.interface';
import { ParametrosSistemaI } from '../../../interfaces/panel-control/parametros-sistema/parametros-sistema.interface';

import { HistorialIntegrantesSolicInfraestService } from '../../../services/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/historial-integrantes-solic-infraest/historial-integrantes-solic-infraest.service';
import { GerentesProyectosSolicInfraestService } from '../../../services/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/gerentes-proyectos-solic-infraest/gerentes-proyectos-solic-infraest.service';
import { InformacionFinancieraSolicInfraestService } from '../../../services/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/informacion-financiera-solic-infraest/informacion-financiera-solic-infraest.service';
import { DocumentacionAnexaSolicInfraestService } from '../../../services/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/documentacion-anex-solic-infraest/documentacion-anex-solic-infraest.service';
import { FotografiasAnexasSolicInfraestService } from '../../../services/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/fot-anex-solic-infraest/fot-anex-solic-infraest.service';
import { ParametrosSistemaService } from '../../../services/panel-control/parametros-sistema/parametros-sistema.service';
import { UnidadesMilitaresService } from '../../../services/panel-control/unidades-militares/unidades-militares.service';
import { GestionArchivosService } from '../../../services/gestion-archivos/gestion-archivos.service';

//INTEGRANTE DE LA LÍNEA DE MANDO DE LA SOLICITUD CON LA VISTA PREVIA DE SU FOTO/FIRMA:
interface IntegranteVista {
  registro: HistorialIntegrantesSolicInfraestI;
  firmaUrl: string | null;
  firmaNoEncontrada: boolean;
}

//CADA UNA DE LAS OCHO FOTOGRAFÍAS DEL REGISTRO DE FOTOGRAFÍAS ANEXAS DE LA SOLICITUD (MISMO ORDEN Y TÍTULOS QUE FotAnexSolicMttoComponent):
interface FotografiaVista {
  titulo: string;
  nombreArchivo: string;
  url: string | null;
  noEncontrada: boolean;
}

//ARCHIVO POR TRAER DEL SERVIDOR DE ARCHIVOS (FIRMA O FOTOGRAFÍA) Y DÓNDE MOSTRARLO:
interface ArchivoPorCargar {
  ruta$: Observable<string>;
  asignar: (url: string | null) => void;
}

const DEFINICIONES_FOTOGRAFIAS: { campo: keyof FotografiasAnexasSolicInfraestI; titulo: string }[] = [
  { campo: 'nombreArchivoFotoExtensionOFormatoPosibLocEdifSolicInfraest', titulo: 'Posible localización de la edificación' },
  { campo: 'nombreArchivoFotoExtensionOFormatoVistaPanGrSolicInfraest', titulo: 'Vista panorámica general' },
  { campo: 'nombreArchivoFotoExtensionOFormatoVistaSolicInfraest1', titulo: 'Vista 1' },
  { campo: 'nombreArchivoFotoExtensionOFormatoVistaSolicInfraest2', titulo: 'Vista 2' },
  { campo: 'nombreArchivoFotoExtensionOFormatoAcercDetSolicInfraest1', titulo: 'Acercamiento de detalle 1' },
  { campo: 'nombreArchivoFotoExtensionOFormatoAcercDetSolicInfraest2', titulo: 'Acercamiento de detalle 2' },
  { campo: 'nombreArchivoFotoExtensionOFormatoFotAdicSolicInfraest1', titulo: 'Fotografía adicional 1' },
  { campo: 'nombreArchivoFotoExtensionOFormatoFotAdicSolicInfraest2', titulo: 'Fotografía adicional 2' }
];

//SECCIONES DEL "VER" DE LAS SOLICITUDES DE INFRAESTRUCTURA CON LOS REGISTROS ADJUNTOS A LA SOLICITUD: INTEGRANTES (CON SU FIRMA),
//GERENTES DEL PROYECTO, INFORMACIÓN FINANCIERA, DOCUMENTACIÓN ANEXA (SE ABRE EN OTRA PESTAÑA) Y FOTOGRAFÍAS ANEXAS (EN MINIATURA).
//LA USAN LAS VISTAS DE SOLICITUDES DE MANTENIMIENTO, CONSTRUCCIÓN NUEVA, MANTENIMIENTO SAN. BAS. Y OBRA NUEVA SAN. BAS.:
@Component({
  selector: 'app-vista-anexos-solicitud',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-anexos-solicitud.component.html',
  styleUrl: './vista-anexos-solicitud.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaAnexosSolicitudComponent implements OnChanges, OnDestroy {

  @Input() solicitudInfraestructura: SolicitudesInfraestructurasI | null = null;

  //null = AÚN SE ESTÁ CONSULTANDO:
  integrantes: IntegranteVista[] | null = null;
  gerentes: GerentesProyectosSolicInfraestI[] | null = null;
  informacionFinanciera: InformacionFinancieraSolicInfraestI[] | null = null;
  documentos: DocumentacionAnexaSolicInfraestI[] | null = null;
  fotografias: FotografiaVista[] | null = null;
  //DOCUMENTO QUE SE ESTÁ ABRIENDO (PARA DESHABILITAR SU ENLACE MIENTRAS SE DESCARGA):
  abriendoId: number | null = null;
  errorDocumento = '';

  private subscriptions = new Subscription();
  private readonly urlsCreadas: string[] = [];
  private parametros$: Observable<ParametrosSistemaI> | null = null;
  private readonly carpetasUnidades = new Map<string, Observable<string>>();

  constructor(
    private readonly integrantesService: HistorialIntegrantesSolicInfraestService,
    private readonly gerentesService: GerentesProyectosSolicInfraestService,
    private readonly informacionFinancieraService: InformacionFinancieraSolicInfraestService,
    private readonly documentacionService: DocumentacionAnexaSolicInfraestService,
    private readonly fotografiasService: FotografiasAnexasSolicInfraestService,
    private readonly parametrosSistemaService: ParametrosSistemaService,
    private readonly unidadesMilitaresService: UnidadesMilitaresService,
    private readonly gestionArchivosService: GestionArchivosService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['solicitudInfraestructura']) this.cargar();
  }

  ngOnDestroy(): void {
    this.limpiar();
  }

  get totalFotografias(): number {
    return this.fotografias?.filter(fotografia => !!fotografia.nombreArchivo).length ?? 0;
  }

  private limpiar(): void {
    this.subscriptions.unsubscribe();
    this.subscriptions = new Subscription();
    this.urlsCreadas.forEach(url => URL.revokeObjectURL(url));
    this.urlsCreadas.length = 0;
    this.parametros$ = null;
    this.carpetasUnidades.clear();
  }

  private cargar(): void {
    this.limpiar();
    this.integrantes = this.gerentes = this.informacionFinanciera = this.documentos = this.fotografias = null;
    this.abriendoId = null;
    this.errorDocumento = '';
    const id = this.solicitudInfraestructura?.idSolicitudInfraestructura;
    if (!id) return;

    //LOS REGISTROS SE CONSULTAN EN PARALELO; SI UNA CONSULTA FALLA, ESA SECCIÓN QUEDA VACÍA SIN AFECTAR A LAS DEMÁS:
    const vacio = <T>(consulta: Observable<T[]>): Observable<T[]> => consulta.pipe(catchError(() => of([] as T[])));
    this.subscriptions.add(forkJoin({
      integrantes: vacio(this.integrantesService.findAllInfrastructureRequestMemberHistories(undefined, id, undefined, undefined, 'idHistorialIntegranteSolicitudInfraestructura', 'ASC')),
      gerentes: vacio(this.gerentesService.findAllInfrastructureRequestProjectManagers(undefined, undefined, id)),
      informacionFinanciera: vacio(this.informacionFinancieraService.findAllInfrastructureRequestFinancialInformation(undefined, id)),
      documentos: vacio(this.documentacionService.findAllAttachedDocumentationOfInfrastructureRequests(undefined, undefined, id, 'idDocumentacionAnexaSolicInfraest', 'ASC')),
      fotografias: vacio(this.fotografiasService.findAllAttachedPhotographsOfInfrastructureRequests(undefined, id))
    }).subscribe(resultado => {
      this.integrantes = resultado.integrantes.map(registro => ({ registro, firmaUrl: null, firmaNoEncontrada: false }));
      this.gerentes = resultado.gerentes;
      this.informacionFinanciera = resultado.informacionFinanciera;
      this.documentos = resultado.documentos;
      const registroFotografias = resultado.fotografias[0] ?? null;
      this.fotografias = DEFINICIONES_FOTOGRAFIAS.map(definicion => ({
        titulo: definicion.titulo,
        nombreArchivo: String(registroFotografias?.[definicion.campo] ?? '').trim(),
        url: null,
        noEncontrada: false
      }));
      this.cdr.markForCheck();
      this.cargarArchivos();
    }));
  }

  //TRAE LAS FIRMAS Y LAS FOTOGRAFÍAS DEL SERVIDOR DE ARCHIVOS UNA DETRÁS DE OTRA (concatMap) Y NO EN PARALELO: EL BACKEND REGISTRA
  //CADA RUTA ESTÁTICA EN UN MAPA EN MEMORIA Y CON MUCHAS PETICIONES SIMULTÁNEAS ALGUNOS ARCHIVOS QUEDABAN COMO "NO ENCONTRADOS"
  //(MISMA RAZÓN QUE EN FotAnexSolicMttoComponent.cargarPreviews):
  private cargarArchivos(): void {
    const porCargar: ArchivoPorCargar[] = [];

    (this.integrantes ?? []).forEach(integrante => {
      const nombre = String(integrante.registro.nombreArchivoFotoFirmaIntegranteSolicitudInfraestructura ?? '').trim();
      if (!nombre) return;
      porCargar.push({
        ruta$: this.carpetaFirmas(integrante.registro).pipe(map(carpeta => carpeta + nombre)),
        asignar: url => { integrante.firmaUrl = url; integrante.firmaNoEncontrada = !url; }
      });
    });

    (this.fotografias ?? []).filter(fotografia => !!fotografia.nombreArchivo).forEach(fotografia => {
      porCargar.push({
        ruta$: this.carpetaSolicitud('rutaDestinoArchivosFotografiasAnexasSolicInfraest').pipe(map(carpeta => carpeta + fotografia.nombreArchivo)),
        asignar: url => { fotografia.url = url; fotografia.noEncontrada = !url; }
      });
    });

    if (!porCargar.length) return;
    this.subscriptions.add(from(porCargar).pipe(
      concatMap(archivo => archivo.ruta$.pipe(
        concatMap(ruta => this.gestionArchivosService.getFile(ruta)),
        concatMap(({ rutaEstatica }) => this.gestionArchivosService.getFileBytes(rutaEstatica)),
        map(bytes => ({ archivo, bytes: bytes as Blob | null })),
        catchError(() => of({ archivo, bytes: null as Blob | null }))
      ))
    ).subscribe(({ archivo, bytes }) => {
      archivo.asignar(bytes ? this.crearUrl(bytes) : null);
      this.cdr.markForCheck();
    }));
  }

  private crearUrl(blob: Blob): string {
    const url = URL.createObjectURL(blob);
    this.urlsCreadas.push(url);
    return url;
  }

  private parametros(): Observable<ParametrosSistemaI> {
    if (!this.parametros$) {
      this.parametros$ = this.parametrosSistemaService.getSystemParameterbyId(1).pipe(map(respuesta => respuesta.parametrosSistemaDTO), shareReplay(1));
    }
    return this.parametros$;
  }

  //CARPETA DE ALMACENAMIENTO DE UNA UNIDAD MILITAR (SE CONSULTA POR SU SIGLA SI EL DTO NO LA TRAE; SE CONSULTA UNA SOLA VEZ POR SIGLA):
  private carpetaUnidad(unidadMilitar: { siglaoAcronimoUnidadMilitar?: String; nombreCarpetaAlmacenamientoUnidadMilitar?: String } | null | undefined): Observable<string> {
    const carpeta = String(unidadMilitar?.nombreCarpetaAlmacenamientoUnidadMilitar || '').trim();
    if (carpeta) return of(carpeta);
    const sigla = String(unidadMilitar?.siglaoAcronimoUnidadMilitar || '').trim();
    if (!this.carpetasUnidades.has(sigla)) {
      this.carpetasUnidades.set(sigla, this.unidadesMilitaresService.getMilitaryUnitbySiglaoAcronimo(sigla).pipe(
        map(({ unidadMilitarDTO }) => String(unidadMilitarDTO?.nombreCarpetaAlmacenamientoUnidadMilitar || '').trim()),
        shareReplay(1)
      ));
    }
    return this.carpetasUnidades.get(sigla)!;
  }

  //CARPETA PRINCIPAL + RUTA (TAL CUAL ESTÁN EN LOS PARÁMETROS DEL SISTEMA) + CARPETA DE LA UNIDAD MILITAR, CON SEPARADOR FINAL:
  private unirRuta(principal: string, ruta: string, carpetaUnidad: string): string {
    const rutaBase = principal + ruta;
    const baseNormalizada = /[\\/]$/.test(rutaBase) ? rutaBase : `${rutaBase}/`;
    return `${baseNormalizada}${carpetaUnidad.replace(/^[\\/]+|[\\/]+$/g, '')}/`;
  }

  //CARPETA PRINCIPAL + RUTA DE LOS PARÁMETROS DEL SISTEMA + CARPETA DE LA UNIDAD MILITAR DE LA SOLICITUD — MISMO PATRÓN QUE
  //ListadoDocumentacionAnexaSolicMttoComponent Y FotAnexSolicMttoComponent:
  private carpetaSolicitud(campoRuta: 'rutaDestinoArchivosDocumentacionAnexaSolicInfraest' | 'rutaDestinoArchivosFotografiasAnexasSolicInfraest'): Observable<string> {
    return forkJoin({ parametros: this.parametros(), carpetaUnidad: this.carpetaUnidad(this.solicitudInfraestructura?.unidadMilitarDTO) }).pipe(
      map(({ parametros, carpetaUnidad }) => {
        const ruta = String(parametros?.[campoRuta] || '').trim();
        if (!ruta || !carpetaUnidad) throw new Error('SIN RUTA O CARPETA DE LA UNIDAD MILITAR DE LA SOLICITUD');
        return this.unirRuta(String(parametros.rutaDestinoCarpetaPrincipalServidorAplicaciones).trim(), ruta, carpetaUnidad);
      })
    );
  }

  //LA FIRMA DEL INTEGRANTE SE TOMA DEL HISTORIAL DE INTEGRANTES DE DOCUMENTOS: CARPETA PRINCIPAL + RUTA DE ESE HISTORIAL + CARPETA DE LA
  //UNIDAD MILITAR DEL INTEGRANTE — MISMO PATRÓN QUE VistaHistorialIntegranteDocumentosComponent:
  private carpetaFirmas(integrante: HistorialIntegrantesSolicInfraestI): Observable<string> {
    return forkJoin({ parametros: this.parametros(), carpetaUnidad: this.carpetaUnidad(integrante.unidadMilitarDTO) }).pipe(
      map(({ parametros, carpetaUnidad }) => {
        const ruta = String(parametros?.rutaDestinoArchivosHistorialIntegrantesDocumentos || '').trim();
        if (!ruta || !carpetaUnidad) throw new Error('SIN RUTA O CARPETA DE LA UNIDAD MILITAR DEL INTEGRANTE');
        return this.unirRuta(String(parametros.rutaDestinoCarpetaPrincipalServidorAplicaciones).trim(), ruta, carpetaUnidad);
      })
    );
  }

  //ABRE EL DOCUMENTO ANEXO EN OTRA PESTAÑA (CON EL TOKEN DE AUTORIZACIÓN). LA PESTAÑA SE ABRE ANTES DE LA DESCARGA PARA QUE EL
  //NAVEGADOR NO LA BLOQUEE COMO VENTANA EMERGENTE — MISMO PATRÓN QUE ListadoDocumentacionAnexaSolicMttoComponent.abrirArchivo:
  abrirDocumento(documento: DocumentacionAnexaSolicInfraestI): void {
    const nombre = String(documento.nombreArchivoDocumentoAnexoSolicInfraest ?? '').trim();
    if (!nombre || this.abriendoId !== null) return;
    const pestana = window.open('', '_blank');
    this.abriendoId = documento.idDocumentacionAnexaSolicInfraest ?? -1;
    this.errorDocumento = '';
    const esPdf = nombre.toLowerCase().endsWith('.pdf');
    this.subscriptions.add(this.carpetaSolicitud('rutaDestinoArchivosDocumentacionAnexaSolicInfraest').pipe(
      concatMap(carpeta => this.gestionArchivosService.getFile(carpeta + nombre)),
      concatMap(({ rutaEstatica }) => this.gestionArchivosService.getFileBytes(rutaEstatica))
    ).subscribe({
      next: bytes => {
        const url = this.crearUrl(esPdf ? new Blob([bytes], { type: 'application/pdf' }) : bytes);
        if (pestana) pestana.location.href = url; else window.open(url, '_blank');
        this.abriendoId = null;
        this.cdr.markForCheck();
      },
      error: () => {
        pestana?.close();
        this.abriendoId = null;
        this.errorDocumento = `No se encontró el archivo "${nombre}" en el servidor de archivos.`;
        this.cdr.markForCheck();
      }
    }));
  }

  //ABRE LA FOTOGRAFÍA O LA FIRMA EN TAMAÑO COMPLETO EN OTRA PESTAÑA (YA ESTÁ DESCARGADA COMO blob:):
  abrirImagen(url: string | null): void {
    if (url) window.open(url, '_blank');
  }

  nombreCompleto(...partes: (String | null | undefined)[]): string {
    return partes.map(parte => String(parte ?? '').trim()).filter(Boolean).join(' ');
  }
}
