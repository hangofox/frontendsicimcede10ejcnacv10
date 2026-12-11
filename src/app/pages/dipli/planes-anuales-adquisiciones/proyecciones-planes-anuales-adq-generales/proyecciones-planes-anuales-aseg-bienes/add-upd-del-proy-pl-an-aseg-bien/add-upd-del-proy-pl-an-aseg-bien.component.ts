import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesAsegBienesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-aseg-bienes/proyecciones-planes-anuales-aseg-bienes.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { aMayusculasDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE ASEGURAMIENTOS DE BIENES (TABLA_PROYECCIONES_PLANES_ANUALES_ASEG_BIENES). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-aseg-bien',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-proy-pl-an-aseg-bien.component.html',
  styleUrl: './add-upd-del-proy-pl-an-aseg-bien.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnAsegBienComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualAsegBienData: ProyeccionesPlanesAnualesAsegBienesI | null = null;
  //LA PROYECCIÓN DE ASEGURAMIENTO DE BIENES SIEMPRE QUEDA ASOCIADA A LA PROYECCIÓN GENERAL DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesAsegBienesI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesAsegBienesForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['proyeccionPlanAnualAsegBienData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualAsegBienData;
    this.proyeccionesPlanesAnualesAsegBienesForm = this.formBuilder.group({
      idProyeccionPlanAnualAsegBien: [registro?.idProyeccionPlanAnualAsegBien ?? null],
      nombreProyeccionPlanAnualAsegBien: [registro?.nombreProyeccionPlanAnualAsegBien ?? '', Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesAsegBienesForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesAsegBienesForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesAsegBienesForm.invalid) {
      this.proyeccionesPlanesAnualesAsegBienesForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesAsegBienesForm.getRawValue();

    const proyeccionPlanAnualAsegBien: ProyeccionesPlanesAnualesAsegBienesI = {
      idProyeccionPlanAnualAsegBien: valoresFormulario.idProyeccionPlanAnualAsegBien ?? undefined,
      nombreProyeccionPlanAnualAsegBien: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualAsegBien),
      proyeccionPlanAnualAdqGeneralDTO: this.proyeccionPlanAnualAdqGeneral
    };
    this.guardar.emit(proyeccionPlanAnualAsegBien);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualAsegBien = this.proyeccionesPlanesAnualesAsegBienesForm.getRawValue().idProyeccionPlanAnualAsegBien;
    if (idProyeccionPlanAnualAsegBien) {
      this.eliminar.emit(Number(idProyeccionPlanAnualAsegBien));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
