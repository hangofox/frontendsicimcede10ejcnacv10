import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { EquiposIngenierosI } from '../../../interfaces/dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { EquiposIngenierosService } from '../../../services/dinco/equipos-ingenieros/equipos-ingenieros.service';

//MICROLISTADO DE EQUIPOS DE INGENIEROS QUE SE ABRE COMO UNA VENTANA SOBRE LOS FORMULARIOS DE DIPLI (BOTÓN [?]) — MISMO PATRÓN QUE
//MicrolistadoEquiposIngenierosComponent DE EQUIPOS DE TRANSPORTE (DINCO), SIN RESTRINGIR LA CLASIFICACIÓN:
@Component({
  selector: 'app-microlistado-equipos-ingenieros',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './microlistado-equipos-ingenieros.component.html',
  styleUrl: './microlistado-equipos-ingenieros.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MicrolistadoEquiposIngenierosComponent implements OnInit {

  @Output() seleccionarEquipoIngeniero = new EventEmitter<EquiposIngenierosI>();
  @Output() cerrarModal = new EventEmitter<void>();

  equiposIngenieros: EquiposIngenierosI[] = [];
  totalRegistros = 0;
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  equiposIngenierosForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private changeDetectorRef: ChangeDetectorRef,
    private equiposIngenierosService: EquiposIngenierosService
  ) {
    this.equiposIngenierosForm = this.formBuilder.group({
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

  //CONSULTA PAGINADA CONTRA EL BACKEND:
  accionListar(): void {
    const keyword = String(this.equiposIngenierosForm.value.ctextPalabraClave || '').trim().toUpperCase() || undefined;
    this.equiposIngenierosService.findAllEngineerEquipmentsPag(this.paginaActual, this.tandaNumeroRegistrosporPagina, undefined, keyword, undefined, undefined, undefined, undefined, undefined, 'denominacionEquipoIngeniero', 'ASC').subscribe({
      next: (equiposIngenieros) => {
        this.equiposIngenieros = equiposIngenieros;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL LISTAR EQUIPOS DE INGENIEROS: ', err)
    });
    this.equiposIngenierosService.findCountTotalRegisters(undefined, keyword).subscribe({
      next: (totalRegistros) => {
        this.totalRegistros = totalRegistros;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL CONTAR EQUIPOS DE INGENIEROS: ', err)
    });
  }

  //DEVUELVE EL REGISTRO ELEGIDO AL FORMULARIO QUE ABRIÓ EL MICROLISTADO PARA QUE ESCRIBA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  ponerNumeroInventario(registro: EquiposIngenierosI): void {
    this.seleccionarEquipoIngeniero.emit(registro);
  }

  cambiarPagina(pagina: number): void { this.paginaActual = pagina; this.accionListar(); }

  seleccionarTandaNumeroRegistrosporPagina(): void {
    this.tandaNumeroRegistrosporPagina = Number(this.equiposIngenierosForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.buscar();
  }

  calcularTotalPaginas(): number { return Math.max(Math.ceil(this.totalRegistros / this.tandaNumeroRegistrosporPagina), 1); }
}
