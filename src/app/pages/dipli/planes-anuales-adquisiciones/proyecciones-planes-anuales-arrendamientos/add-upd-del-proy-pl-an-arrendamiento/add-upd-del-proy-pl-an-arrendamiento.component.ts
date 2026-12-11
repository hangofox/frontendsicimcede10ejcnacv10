import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesArrendamientosI } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/proyecciones-planes-anuales-arrendamientos.interface';
import { InfraestructurasArrendadasI } from '../../../../../interfaces/digei/finca-raiz/infraestructuras-arrendadas/infraestructuras-arrendadas.interface';
import { aMayusculasDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE ARRENDAMIENTOS (TABLA_PROYECCIONES_PLANES_ANUALES_ARRENDAMIENTOS). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-arrendamiento',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-proy-pl-an-arrendamiento.component.html',
  styleUrl: './add-upd-del-proy-pl-an-arrendamiento.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnArrendamientoComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualArrendamientoData: ProyeccionesPlanesAnualesArrendamientosI | null = null;
  @Input() infraestructurasArrendadas: InfraestructurasArrendadasI[] = [];

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesArrendamientosI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesArrendamientosForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['proyeccionPlanAnualArrendamientoData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualArrendamientoData;
    this.proyeccionesPlanesAnualesArrendamientosForm = this.formBuilder.group({
      idProyeccionPlanAnualArrendamiento: [registro?.idProyeccionPlanAnualArrendamiento ?? null],
      nombreProyeccionPlanAnualArrendamiento: [registro?.nombreProyeccionPlanAnualArrendamiento ?? '', Validators.required],
      infraestructuraArrendadaSeleccionado: [registro?.infraestructuraArrendadaDTO?.idInfraestructuraArrendada ?? '', Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesArrendamientosForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesArrendamientosForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesArrendamientosForm.invalid) {
      this.proyeccionesPlanesAnualesArrendamientosForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesArrendamientosForm.getRawValue();
    const infraestructuraArrendada = this.infraestructurasArrendadas.find(item => item.idInfraestructuraArrendada === Number(valoresFormulario.infraestructuraArrendadaSeleccionado)) ?? this.proyeccionPlanAnualArrendamientoData?.infraestructuraArrendadaDTO;

    const proyeccionPlanAnualArrendamiento: ProyeccionesPlanesAnualesArrendamientosI = {
      idProyeccionPlanAnualArrendamiento: valoresFormulario.idProyeccionPlanAnualArrendamiento ?? undefined,
      nombreProyeccionPlanAnualArrendamiento: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualArrendamiento),
      infraestructuraArrendadaDTO: infraestructuraArrendada as InfraestructurasArrendadasI
    };
    this.guardar.emit(proyeccionPlanAnualArrendamiento);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualArrendamiento = this.proyeccionesPlanesAnualesArrendamientosForm.getRawValue().idProyeccionPlanAnualArrendamiento;
    if (idProyeccionPlanAnualArrendamiento) {
      this.eliminar.emit(Number(idProyeccionPlanAnualArrendamiento));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
