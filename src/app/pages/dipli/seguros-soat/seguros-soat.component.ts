import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface OpcionSegurosSoat {
  titulo: string;
  ruta?: string;//SIN RUTA: OPCIÓN VISUAL QUE AÚN NO NAVEGA (SU COMPONENTE TODAVÍA NO EXISTE).
}

//ÁREA SEGUROS Y SOAT DE DIPLI: MISMO ESQUEMA DE LAS ÁREAS DE DINCO (EL MÓDULO MUESTRA EL ÁREA Y EL ÁREA MUESTRA SUS OPCIONES).
//LAS TABLAS HIJAS NO VAN AQUÍ: SE ABREN CON LOS BOTONES DEL LISTADO DE SU TABLA PADRE.
@Component({
  selector: 'app-seguros-soat',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './seguros-soat.component.html',
  styleUrl: './seguros-soat.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SegurosSoatComponent {
  readonly opciones: OpcionSegurosSoat[] = [
    //CONTRATOS DE SEGUROS, INCLUSIONES DE SEGUROS: SE ABREN DESDE LOS BOTONES DE CADA REGISTRO EN SU LISTADO:
    { titulo: 'Proyecciones de seguros de infraestructuras', ruta: '/dipli/seguros-soat/proyecciones-seguros-infraestructuras/listado-proy-seguros-infraestructuras' },
    //INCLUSIONES DE SEGUROS: SE ABREN DESDE LOS BOTONES DE CADA REGISTRO EN SU LISTADO:
    { titulo: 'Aseguramientos de equipos de ingenieros', ruta: '/dipli/seguros-soat/aseguramientos-equipos-ingenieros/listado-aseguramientos-equipos-ingenieros' },
    //INCLUSIONES DE SEGUROS: SE ABREN DESDE LOS BOTONES DE CADA REGISTRO EN SU LISTADO:
    { titulo: 'Aseguramientos de equipos de línea blanca', ruta: '/dipli/seguros-soat/aseguramientos-lineas-blancas/listado-aseguramientos-lineas-blancas' },
    //DOCUMENTOS ANEXOS DE COTIZACIONES: SE ABREN DESDE LOS BOTONES DE CADA REGISTRO EN SU LISTADO:
    { titulo: 'Proyecciones de SOAT de equipos de línea blanca', ruta: '/dipli/seguros-soat/proyecciones-soats-lineas-blancas/listado-proy-soats-lineas-blancas' }
  ];
}
