import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ApoyosObrRedMitigGestRiesgDesastI } from '../../../../../interfaces/digei/gestion-riesgo/apoyos-obr-red-mitig-gest-riesg-desast/apoyos-obr-red-mitig-gest-riesg-desast.interface';
import { ApoyosObrRedMitigGestRiesgDesastService } from '../../../../../services/digei/gestion-riesgo/apoyos-obr-red-mitig-gest-riesg-desast/apoyos-obr-red-mitig-gest-riesg-desast.service';

//MICROLISTADO DE APOYOS A OBRAS, REDUCCIÓN Y MITIGACIÓN DE GESTIÓN DEL RIESGO, QUE SE ABRE COMO UNA VENTANA SOBRE EL FORMULARIO QUE LO
//INVOCA — MISMO PATRÓN QUE MicrolistadoResponsablesComponent:
@Component({
  selector: 'app-microlistado-apoy-obr-red-mitig-gest-rsg-desast',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './microlistado-apoy-obr-red-mitig-gest-rsg-desast.component.html',
  styleUrl: './microlistado-apoy-obr-red-mitig-gest-rsg-desast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MicrolistadoApoyObrRedMitigGestRsgDesastComponent implements OnInit {

  @Output() seleccionarApoyo = new EventEmitter<ApoyosObrRedMitigGestRiesgDesastI>();
  @Output() cerrarModal = new EventEmitter<void>();

  apoyos: ApoyosObrRedMitigGestRiesgDesastI[] = [];
  totalRegistros = 0;
  paginaActual = 0;
  tandaNumeroRegistrosporPagina = 10;
  apoyosForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private changeDetectorRef: ChangeDetectorRef,
    private apoyosObrRedMitigGestRiesgDesastService: ApoyosObrRedMitigGestRiesgDesastService
  ) {
    this.apoyosForm = this.formBuilder.group({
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

  //CONSULTA PAGINADA CONTRA EL BACKEND (LOS MÁS RECIENTES PRIMERO):
  accionListar(): void {
    const keyword = String(this.apoyosForm.value.ctextPalabraClave || '').trim().toUpperCase() || undefined;

    this.apoyosObrRedMitigGestRiesgDesastService.findAllSupportsWorksReductionMitigationRiskManagementDisastersPag(this.paginaActual, this.tandaNumeroRegistrosporPagina,
      undefined, keyword, undefined, 'idApoyoObrRedMitigGestRiesgDesast', 'DESC').subscribe({
      next: (apoyos) => {
        this.apoyos = apoyos;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL LISTAR APOYOS: ', err)
    });

    this.apoyosObrRedMitigGestRiesgDesastService.findCountTotalRegisters(undefined, keyword).subscribe({
      next: (totalRegistros) => {
        this.totalRegistros = totalRegistros;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => console.error('ERROR AL CONTAR APOYOS: ', err)
    });
  }

  //DEVUELVE EL APOYO ELEGIDO AL FORMULARIO QUE ABRIÓ EL MICROLISTADO PARA QUE ESCRIBA SU NÚMERO DE REGISTRO EN LA CAJA DE TEXTO:
  ponerNumeroRegistroApoyo(apoyo: ApoyosObrRedMitigGestRiesgDesastI): void {
    this.seleccionarApoyo.emit(apoyo);
  }

  //LAS FECHAS LLEGAN COMO yyyy-MM-ddTHH:mm:ss; EN LA TABLA SOLO SE MUESTRA EL DÍA:
  fecha(valor: String | null | undefined): string {
    return String(valor ?? '').slice(0, 10) || '-';
  }

  cambiarPagina(pagina: number): void { this.paginaActual = pagina; this.accionListar(); }
  seleccionarTandaNumeroRegistrosporPagina(): void {
    this.tandaNumeroRegistrosporPagina = Number(this.apoyosForm.value.cboxTandaNumeroRegistrosporPaginaSeleccionado);
    this.buscar();
  }
  calcularTotalPaginas(): number { return Math.max(Math.ceil(this.totalRegistros / this.tandaNumeroRegistrosporPagina), 1); }
}
