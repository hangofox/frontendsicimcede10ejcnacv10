import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface OpcionPiscinas {
  titulo: string;
  ruta?: string;//SIN RUTA: OPCIÓN VISUAL QUE AÚN NO NAVEGA (SU COMPONENTE TODAVÍA NO EXISTE).
}

//ÁREA PISCINAS DE DIPLI: MISMO ESQUEMA DE LAS ÁREAS DE DINCO (EL MÓDULO MUESTRA EL ÁREA Y EL ÁREA MUESTRA SUS OPCIONES).
//LAS TABLAS HIJAS NO VAN AQUÍ: SE ABREN CON LOS BOTONES DEL LISTADO DE SU TABLA PADRE.
@Component({
  selector: 'app-piscinas',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './piscinas.component.html',
  styleUrl: './piscinas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PiscinasComponent {
  readonly opciones: OpcionPiscinas[] = [
    //EL HISTORIAL DE QUÍMICOS SE ABRE DESDE EL BOTÓN DE HISTORIAL DE CADA PISCINA EN SU LISTADO:
    { titulo: 'Piscinas de infraestructuras', ruta: '/dipli/piscinas/piscinas-infraestructuras/listado-piscinas-infraestructuras' }
  ];
}
