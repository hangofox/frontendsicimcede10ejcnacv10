import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export interface PasoVistaLineaMando {
  siglaoAcronimo: string;
  aprobado: boolean;
}

//MISMA FORMA QUE LA LÍNEA DE MANDO QUE ARMA CADA LISTADO DE SOLICITUDES (TRAMO COMÚN Y FINALES ALTERNATIVOS):
export interface VistaLineaMando {
  tramoComun: PasoVistaLineaMando[];
  finalesAlternativos: { pasos: PasoVistaLineaMando[]; enCurso: boolean }[];
}

//LÍNEA DE MANDO DE LA SOLICITUD EN LA VISTA, CON EL MISMO DIBUJO DE LA COLUMNA DEL LISTADO (PASOS EN VERDE LOS QUE YA TIENEN
//INTEGRANTE REGISTRADO EN EL HISTORIAL):
@Component({
  selector: 'app-vista-linea-mando',
  standalone: true,
  templateUrl: './vista-linea-mando.component.html',
  styleUrl: './vista-linea-mando.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaLineaMandoComponent {
  @Input() etiqueta = 'Línea de mando de la solicitud';
  @Input() lineaMando: VistaLineaMando | null = null;
}
