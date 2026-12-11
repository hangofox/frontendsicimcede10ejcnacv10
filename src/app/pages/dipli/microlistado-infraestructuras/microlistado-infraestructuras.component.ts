import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { InfraestructurasI } from '../../../interfaces/digei/finca-raiz/infraestructuras/infraestructuras.interface';
import { InfraestructurasService } from '../../../services/digei/finca-raiz/infraestructuras/infraestructuras.service';

//MICROLISTADO DE INFRAESTRUCTURAS QUE SE ABRE COMO UNA VENTANA SOBRE LOS FORMULARIOS DE DIPLI (BOTÓN [?]) — MISMO PATRÓN QUE
//MicrolistadoEquiposIngenierosComponent DE EQUIPOS DE TRANSPORTE (DINCO), SIN RESTRINGIR LA CLASIFICACIÓN:
@Component({
  selector: 'app-microlistado-infraestructuras',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './microlistado-infraestructuras.component.html',
  styleUrl: './microlistado-infraestructuras.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MicrolistadoInfraestructurasComponent implements OnInit {

  @Output() seleccionarInfraestructura = new EventEmitter<InfraestructurasI>();
  @Output() cerrarModal = new EventEmitter<void>();

  infraestructuras: InfraestructurasI[] = [];
  totalRegistros = 0;
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;

  infraestructurasForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private changeDetectorRef: ChangeDetectorRef,
    private infraestructurasService: InfraestructurasService
  ) {
    this.infraestructurasForm = this.formBuilder.group({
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
    const keyword = String(this.infraestructurasForm.value.ctextPalabraClave || '').trim().toUpperCase() || undefined;
    this.infraestructurasService.findAllInfrastructuresPag(this.paginaActual, this.tandaNumeroRegistrosporPagina, undefined, keyword, undefined, 'denominacionInfraestructura', 'ASC').subscribe({
      next: (infraestructuras) => {
        this.infraestructuras = infraestructuras;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL LISTAR INFRAESTRUCTURAS: ', err)
    });
    this.infraestructurasService.findCountTotalRegisters(undefined, keyword).subscribe({
      next: (totalRegistros) => {
        this.totalRegistros = totalRegistros;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL CONTAR INFRAESTRUCTURAS: ', err)
    });
  }

  //DEVUELVE EL REGISTRO ELEGIDO AL FORMULARIO QUE ABRIÓ EL MICROLISTADO PARA QUE ESCRIBA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO:
  ponerNumeroInventario(registro: InfraestructurasI): void {
    this.seleccionarInfraestructura.emit(registro);
  }

  cambiarPagina(pagina: number): void { this.paginaActual = pagina; this.accionListar(); }

  seleccionarTandaNumeroRegistrosporPagina(): void {
    this.tandaNumeroRegistrosporPagina = Number(this.infraestructurasForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.buscar();
  }

  calcularTotalPaginas(): number { return Math.max(Math.ceil(this.totalRegistros / this.tandaNumeroRegistrosporPagina), 1); }
}
