import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

//DATO DE UNA VISTA QUE MUESTRA, IGUAL QUE LA COLUMNA DEL LISTADO, SI EL REGISTRO TIENE ASOCIADOS: CHULO VERDE CON LA CANTIDAD SI
//TIENE, "NO" SI NO TIENE (0) Y "…" MIENTRAS EL LISTADO TERMINA DE CONTARLOS (null O undefined):
@Component({
  selector: 'app-vista-asociados',
  standalone: true,
  templateUrl: './vista-asociados.component.html',
  styleUrl: './vista-asociados.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaAsociadosComponent {
  @Input({ required: true }) etiqueta = '';
  @Input() cantidad: number | null | undefined = undefined;
  //TEXTO DEL TOOLTIP DEL CHULO, EJ. "gerente(s) del proyecto":
  @Input() descripcion = 'registro(s)';
  //ALGUNOS LISTADOS MUESTRAN SOLO LA CANTIDAD, SIN EL CHULO (EJ. PROYECCIONES DE MUNICIONES, DIAGNÓSTICOS Y DEMÉRITOS DE EQUIPOS):
  @Input() conChulo = true;
}
