import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { EquiposIngenierosI } from '../../../../../interfaces/dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { EquiposIngenierosService } from '../../../../../services/dinco/equipos-ingenieros/equipos-ingenieros.service';
import { CLASIFICACION_EQUIPOS_TRANSPORTES, SUBCLASIFICACION_EQUIPOS_TRANSPORTES } from '../../equipos-transportes.constantes';

//MICROLISTADO DE EQUIPOS DE TRANSPORTE (CLASIFICACIÓN "EQUIPO DE COMBATE" Y SUBCLASIFICACIÓN "EQUIPO DE TRANSPORTE"), QUE SE ABRE COMO UNA
//VENTANA SOBRE LOS FORMULARIOS DE LOS HISTORIALES DE EQUIPOS DE TRANSPORTE — MISMO PATRÓN QUE MicrolistadoResponsablesComponent:
@Component({
  selector: 'app-microlistado-equipos-ingenieros',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './microlistado-equipos-ingenieros.component.html',
  styleUrl: './microlistado-equipos-ingenieros.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MicrolistadoEquiposIngenierosComponent implements OnInit {

  @Output() seleccionarEquipoTransporte = new EventEmitter<EquiposIngenierosI>();
  @Output() cerrarModal = new EventEmitter<void>();

  readonly clasificacion = CLASIFICACION_EQUIPOS_TRANSPORTES;
  readonly subclasificacion = SUBCLASIFICACION_EQUIPOS_TRANSPORTES;

  equiposTransportes: EquiposIngenierosI[] = [];
  totalRegistros = 0;
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;
  equiposTransportesForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private changeDetectorRef: ChangeDetectorRef,
    private equiposIngenierosService: EquiposIngenierosService
  ) {
    this.equiposTransportesForm = this.formBuilder.group({
      ctextPalabraClave: new FormControl(''),
      cboxTandaNumeroRegistrosporPaginaSeleccionado: new FormControl('10')
    });
  }

  ngOnInit(): void {
    this.accionListar();
  }

  buscar(): void {
    this.paginaActual = 0;
    this.accionListar();
  }

  //CONSULTA PAGINADA CONTRA EL BACKEND, SIEMPRE RESTRINGIDA A LA CLASIFICACIÓN Y SUBCLASIFICACIÓN DE LOS EQUIPOS DE TRANSPORTE:
  accionListar(): void {
    const keyword = String(this.equiposTransportesForm.value.ctextPalabraClave || '').trim().toUpperCase() || undefined;

    this.equiposIngenierosService.findAllEngineerEquipmentsPag(this.paginaActual, this.tandaNumeroRegistrosporPagina, undefined, keyword, undefined,
      this.clasificacion, this.subclasificacion, undefined, undefined, 'denominacionEquipoIngeniero', 'ASC').subscribe({
      next: (equiposTransportes) => {
        this.equiposTransportes = equiposTransportes;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL LISTAR EQUIPOS DE TRANSPORTE: ', err)
    });

    this.equiposIngenierosService.findCountTotalRegisters(undefined, keyword, undefined, this.clasificacion, this.subclasificacion).subscribe({
      next: (totalRegistros) => {
        this.totalRegistros = totalRegistros;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL CONTAR EQUIPOS DE TRANSPORTE: ', err)
    });
  }

  //DEVUELVE EL EQUIPO ELEGIDO AL FORMULARIO QUE ABRIÓ EL MICROLISTADO PARA QUE ESCRIBA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  ponerNumeroInventarioEquipoTransporte(equipoTransporte: EquiposIngenierosI): void {
    this.seleccionarEquipoTransporte.emit(equipoTransporte);
  }

  cambiarPagina(pagina: number): void { this.paginaActual = pagina; this.accionListar(); }
  seleccionarTandaNumeroRegistrosporPagina(): void {
    this.tandaNumeroRegistrosporPagina = Number(this.equiposTransportesForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.buscar();
  }
  calcularTotalPaginas(): number { return Math.max(Math.ceil(this.totalRegistros / this.tandaNumeroRegistrosporPagina), 1); }
}
