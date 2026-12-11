import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface OpcionPlanesAnualesAdquisiciones {
  titulo: string;
  ruta?: string;//SIN RUTA: OPCIÓN VISUAL QUE AÚN NO NAVEGA (SU COMPONENTE TODAVÍA NO EXISTE).
}

//ÁREA PLANES ANUALES DE ADQUISICIONES DE DIPLI: MISMO ESQUEMA DE LAS ÁREAS DE DINCO (EL MÓDULO MUESTRA EL ÁREA Y EL ÁREA MUESTRA SUS OPCIONES).
//LAS TABLAS HIJAS NO VAN AQUÍ: SE ABREN CON LOS BOTONES DEL LISTADO DE SU TABLA PADRE.
@Component({
  selector: 'app-planes-anuales-adquisiciones',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './planes-anuales-adquisiciones.component.html',
  styleUrl: './planes-anuales-adquisiciones.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlanesAnualesAdquisicionesComponent {
  readonly opciones: OpcionPlanesAnualesAdquisiciones[] = [
    //MANTENIMIENTOS DE COMANDOS DE INGENIEROS, INFRAESTRUCTURAS, EQUIPOS FIJOS DE INGENIEROS, BIENES Y SERVICIOS DE EQUIPOS DE INGENIEROS, POZOS, ASEGURAMIENTOS DE BIENES: SE ABREN DESDE LOS BOTONES DE CADA REGISTRO EN SU LISTADO:
    { titulo: 'Proyecciones generales por vigencia', ruta: '/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/listado-proy-pl-an-adq-generales' },
    { titulo: 'Proyecciones de arrendamientos', ruta: '/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/listado-proy-pl-an-arrendamientos' }
  ];
}
