import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { aMayusculasDipli } from '../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES GENERALES (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_GENERALES). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-adq-general',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-proy-pl-an-adq-general.component.html',
  styleUrl: './add-upd-del-proy-pl-an-adq-general.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnAdqGeneralComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualAdqGeneralData: ProyeccionesPlanesAnualesAdqGeneralesI | null = null;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesAdqGeneralesI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesAdqGeneralesForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['proyeccionPlanAnualAdqGeneralData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualAdqGeneralData;
    this.proyeccionesPlanesAnualesAdqGeneralesForm = this.formBuilder.group({
      idProyeccionPlanAnualAdqGeneral: [registro?.idProyeccionPlanAnualAdqGeneral ?? null],
      nombreProyeccionPlanAnualAdqGeneral: [registro?.nombreProyeccionPlanAnualAdqGeneral ?? '', Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesAdqGeneralesForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesAdqGeneralesForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesAdqGeneralesForm.invalid) {
      this.proyeccionesPlanesAnualesAdqGeneralesForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesAdqGeneralesForm.getRawValue();

    const proyeccionPlanAnualAdqGeneral: ProyeccionesPlanesAnualesAdqGeneralesI = {
      idProyeccionPlanAnualAdqGeneral: valoresFormulario.idProyeccionPlanAnualAdqGeneral ?? undefined,
      nombreProyeccionPlanAnualAdqGeneral: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualAdqGeneral)
    };
    this.guardar.emit(proyeccionPlanAnualAdqGeneral);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualAdqGeneral = this.proyeccionesPlanesAnualesAdqGeneralesForm.getRawValue().idProyeccionPlanAnualAdqGeneral;
    if (idProyeccionPlanAnualAdqGeneral) {
      this.eliminar.emit(Number(idProyeccionPlanAnualAdqGeneral));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
