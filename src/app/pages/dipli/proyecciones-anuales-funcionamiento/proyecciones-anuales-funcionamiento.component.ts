import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface OpcionProyeccionesAnualesFuncionamiento {
  titulo: string;
  ruta?: string;//SIN RUTA: OPCIÓN VISUAL QUE AÚN NO NAVEGA (SU COMPONENTE TODAVÍA NO EXISTE).
}

//ÁREA PROYECCIONES ANUALES DE FUNCIONAMIENTO DE DIPLI: MISMO ESQUEMA DE LAS ÁREAS DE DINCO (EL MÓDULO MUESTRA EL ÁREA Y EL ÁREA MUESTRA SUS OPCIONES).
//LAS TABLAS HIJAS NO VAN AQUÍ: SE ABREN CON LOS BOTONES DEL LISTADO DE SU TABLA PADRE.
@Component({
  selector: 'app-proyecciones-anuales-funcionamiento',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './proyecciones-anuales-funcionamiento.component.html',
  styleUrl: './proyecciones-anuales-funcionamiento.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProyeccionesAnualesFuncionamientoComponent {
  readonly opciones: OpcionProyeccionesAnualesFuncionamiento[] = [
    { titulo: 'Historial de proyecciones anuales de adquisiciones de papelerías', ruta: '/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/listado-hist-proy-an-adq-papelerias' },
    { titulo: 'Historial de proyecciones anuales de servicios públicos', ruta: '/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/listado-hist-proy-an-adq-serv-public' },
    { titulo: 'Historial de proyecciones anuales de aseos y limpiezas de infraestructuras', ruta: '/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/listado-hist-proy-an-aseos-limp-infraest' },
    { titulo: 'Historial de proyecciones anuales de multas y sancionatorias', ruta: '/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/listado-hist-proy-an-multas-y-sanc' }
  ];
}
