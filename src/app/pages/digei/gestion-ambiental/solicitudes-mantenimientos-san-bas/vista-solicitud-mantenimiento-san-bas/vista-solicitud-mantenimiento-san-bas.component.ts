import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VistaAnexosSolicitudComponent } from '../../../../../shared/components/vista-anexos-solicitud/vista-anexos-solicitud.component';

import { VistaAsociadosComponent } from '../../../../../shared/components/vista-asociados/vista-asociados.component';
import { VistaLineaMando, VistaLineaMandoComponent } from '../../../../../shared/components/vista-linea-mando/vista-linea-mando.component';

import { SolicitudesInfraestructurasI } from '../../../../../interfaces/digei/mantenimientos-infraestructuras/solicitudes-infraestructuras/solicitudes-infraestructuras.interface';

@Component({
  selector: 'app-vista-solicitud-mantenimiento-san-bas',
  standalone: true,
  imports: [CommonModule, VistaAnexosSolicitudComponent, VistaAsociadosComponent, VistaLineaMandoComponent],
  templateUrl: './vista-solicitud-mantenimiento-san-bas.component.html',
  styleUrl: './vista-solicitud-mantenimiento-san-bas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VistaSolicitudMantenimientoSaneamientoBasicoComponent {

  @Input() solicitudInfraestructuraData: SolicitudesInfraestructurasI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();

  //DATOS QUE EL LISTADO MUESTRA EN COLUMNAS PROPIAS (LÍNEA DE MANDO Y CHULOS/"NO" DE LOS REGISTROS ASOCIADOS); LOS CALCULA EL LISTADO
  //Y SE LOS PASA A LA VISTA PARA QUE EL DETALLE MUESTRE LO MISMO QUE LA FILA (undefined = AÚN SE ESTÁN CONTANDO):
  @Input() lineaMando: VistaLineaMando | null = null;
  @Input() cantidadGerentesProyectos: number | undefined = undefined;
  @Input() cantidadInformacionFinanciera: number | undefined = undefined;
  @Input() cantidadDocumentacionAnexa: number | undefined = undefined;
  @Input() cantidadFotografiasAnexas: number | undefined = undefined;

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
