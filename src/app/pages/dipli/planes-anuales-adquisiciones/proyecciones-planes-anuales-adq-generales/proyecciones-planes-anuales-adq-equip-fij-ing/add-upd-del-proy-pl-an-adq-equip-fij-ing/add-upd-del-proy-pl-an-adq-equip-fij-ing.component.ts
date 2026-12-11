import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProyeccionesPlanesAnualesAdqEquipFijIngI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-equip-fij-ing/proyecciones-planes-anuales-adq-equip-fij-ing.interface';
import { ProyeccionesPlanesAnualesAdqGeneralesI } from '../../../../../../interfaces/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/proyecciones-planes-anuales-adq-generales.interface';
import { aMayusculasDipli } from '../../../../dipli.constantes';

//FORMULARIO DE CREAR / MODIFICAR / ELIMINAR PROYECCIONES DE EQUIPOS FIJOS DE INGENIEROS (TABLA_PROYECCIONES_PLANES_ANUALES_ADQ_EQUIP_FIJ_ING). MISMO PATRÓN QUE AddUpdDelMunicionEspecialComponent:
@Component({
  selector: 'app-add-upd-del-proy-pl-an-adq-equip-fij-ing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-upd-del-proy-pl-an-adq-equip-fij-ing.component.html',
  styleUrl: './add-upd-del-proy-pl-an-adq-equip-fij-ing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddUpdDelProyPlAnAdqEquipFijIngComponent implements OnChanges {

  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() proyeccionPlanAnualAdqEquipFijIngData: ProyeccionesPlanesAnualesAdqEquipFijIngI | null = null;
  //LA PROYECCIÓN DE EQUIPOS FIJOS DE INGENIEROS SIEMPRE QUEDA ASOCIADA A LA PROYECCIÓN GENERAL DESDE LA QUE SE ABRIÓ EL LISTADO (NO SE ELIGE EN EL FORMULARIO):
  @Input({ required: true }) proyeccionPlanAnualAdqGeneral!: ProyeccionesPlanesAnualesAdqGeneralesI;

  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ProyeccionesPlanesAnualesAdqEquipFijIngI>();
  @Output() eliminar = new EventEmitter<number>();

  proyeccionesPlanesAnualesAdqEquipFijIngForm!: FormGroup;

  get banderaCrudGuardar(): boolean { return this.modo === 'guardar'; }
  get banderaCrudModificar(): boolean { return this.modo === 'modificar'; }
  get banderaCrudEliminar(): boolean { return this.modo === 'eliminar'; }

  constructor(private formBuilder: FormBuilder) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modo'] || changes['proyeccionPlanAnualAdqEquipFijIngData']) {
      this.initForm();
    }
  }

  private initForm(): void {
    const registro = this.proyeccionPlanAnualAdqEquipFijIngData;
    this.proyeccionesPlanesAnualesAdqEquipFijIngForm = this.formBuilder.group({
      idProyeccionPlanAnualAdqEquipFijIng: [registro?.idProyeccionPlanAnualAdqEquipFijIng ?? null],
      nombreProyeccionPlanAnualAdqEquipFijIng: [registro?.nombreProyeccionPlanAnualAdqEquipFijIng ?? '', Validators.required]
    });
    if (this.banderaCrudEliminar) {
      this.proyeccionesPlanesAnualesAdqEquipFijIngForm.disable();
    }
  }

  //VERDADERO CUANDO EL CAMPO YA FUE TOCADO Y NO CUMPLE SU VALIDACIÓN (PARA MOSTRAR EL MENSAJE DE ERROR):
  campoInvalido(nombreCampo: string): boolean {
    const control = this.proyeccionesPlanesAnualesAdqEquipFijIngForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  guardarModificar(): void {
    if (this.proyeccionesPlanesAnualesAdqEquipFijIngForm.invalid) {
      this.proyeccionesPlanesAnualesAdqEquipFijIngForm.markAllAsTouched();
      return;
    }
    const valoresFormulario = this.proyeccionesPlanesAnualesAdqEquipFijIngForm.getRawValue();

    const proyeccionPlanAnualAdqEquipFijIng: ProyeccionesPlanesAnualesAdqEquipFijIngI = {
      idProyeccionPlanAnualAdqEquipFijIng: valoresFormulario.idProyeccionPlanAnualAdqEquipFijIng ?? undefined,
      nombreProyeccionPlanAnualAdqEquipFijIng: aMayusculasDipli(valoresFormulario.nombreProyeccionPlanAnualAdqEquipFijIng),
      proyeccionPlanAnualAdqGeneralDTO: this.proyeccionPlanAnualAdqGeneral
    };
    this.guardar.emit(proyeccionPlanAnualAdqEquipFijIng);
  }

  confirmarEliminar(): void {
    const idProyeccionPlanAnualAdqEquipFijIng = this.proyeccionesPlanesAnualesAdqEquipFijIngForm.getRawValue().idProyeccionPlanAnualAdqEquipFijIng;
    if (idProyeccionPlanAnualAdqEquipFijIng) {
      this.eliminar.emit(Number(idProyeccionPlanAnualAdqEquipFijIng));
    }
  }

  closeModal(): void {
    this.cerrarModal.emit();
  }
}
