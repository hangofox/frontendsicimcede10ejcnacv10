import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HistorialEquipTranspApoyObrRedMitigGestRiesgDesastI } from '../../../../../interfaces/dinco/equipos-transportes/historial-equip-transp-apoy-obr-red-mitig-riesg-desast/historial-equip-transp-apoy-obr-red-mitig-riesg-desast.interface';
import { ApoyosObrRedMitigGestRiesgDesastI } from '../../../../../interfaces/digei/gestion-riesgo/apoyos-obr-red-mitig-gest-riesg-desast/apoyos-obr-red-mitig-gest-riesg-desast.interface';
import { EquiposIngenierosI } from '../../../../../interfaces/dinco/equipos-ingenieros/equipos-ingenieros.interface';
import { CLASIFICACION_EQUIPOS_TRANSPORTES, SUBCLASIFICACION_EQUIPOS_TRANSPORTES, esEquipoTransporte } from '../../equipos-transportes.constantes';
import { MicrolistadoApoyObrRedMitigGestRsgDesastComponent } from '../microlistado-apoy-obr-red-mitig-gest-rsg-desast/microlistado-apoy-obr-red-mitig-gest-rsg-desast.component';
import { MicrolistadoEquiposIngenierosComponent } from '../microlistado-equipos-ingenieros/microlistado-equipos-ingenieros.component';

//EL APOYO Y EL EQUIPO DE TRANSPORTE SE ELIGEN EN MICROLISTADOS QUE SE ABREN COMO UNA VENTANA SOBRE ESTE FORMULARIO (BOTÓN [?]) Y DEJAN
//SU NÚMERO EN UNA CAJA DE SOLO LECTURA — MISMO PATRÓN QUE MicrolistadoHistResponsablesInfraestComponent CON MicrolistadoResponsablesComponent:
@Component({
  selector: 'app-add-upd-del-hist-eq-tr-ap-obr-red-mit-rsg-desast',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MicrolistadoApoyObrRedMitigGestRsgDesastComponent, MicrolistadoEquiposIngenierosComponent],
  templateUrl: './add-upd-del-hist-eq-tr-ap-obr-red-mit-rsg-desast.component.html',
  styleUrl: './add-upd-del-hist-eq-tr-ap-obr-red-mit-rsg-desast.component.scss'
})
export class AddUpdDelHistEqTrApObrRedMitRsgDesastComponent implements OnChanges {
  @Input() modo: 'guardar' | 'modificar' | 'eliminar' = 'guardar';
  @Input() data: HistorialEquipTranspApoyObrRedMitigGestRiesgDesastI | null = null;
  @Input() guardando = false;
  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<HistorialEquipTranspApoyObrRedMitigGestRiesgDesastI>();
  @Output() eliminar = new EventEmitter<number>();

  private readonly fb = inject(FormBuilder);
  //EL NÚMERO DE REGISTRO LO GENERA EL BACKEND AL CREAR. EL NÚMERO DE REGISTRO DEL APOYO Y EL NÚMERO DE INVENTARIO DEL EQUIPO SOLO SE
  //LLENAN DESDE LOS MICROLISTADOS; LOS DEMÁS DATOS DEL APOYO Y DEL EQUIPO SE TOMAN DE LO ELEGIDO, POR ESO SOLO SE MUESTRAN (BLOQUEADOS):
  form = this.fb.group({
    registro: [{ value: '', disabled: true }],
    numeroRegistroApoyo: ['', Validators.required],
    unidadMilitarApoyo: [{ value: '', disabled: true }],
    entidadSolicitanteApoyo: [{ value: '', disabled: true }],
    numeroInventarioEquipoTransporte: ['', Validators.required],
    denominacionEquipoTransporte: [{ value: '', disabled: true }],
    clasificacion: [{ value: '', disabled: true }],
    subclasificacion: [{ value: '', disabled: true }],
    elemento: [{ value: '', disabled: true }],
    linea: [{ value: '', disabled: true }],
    placa: ['', Validators.required],
    horas: [null as number | null, [Validators.required, Validators.min(0)]]
  });

  //APOYO Y EQUIPO ELEGIDOS (EN LOS MICROLISTADOS O, AL MODIFICAR, LOS DEL REGISTRO):
  apoyoSeleccionado: ApoyosObrRedMitigGestRiesgDesastI | null = null;
  equipoTransporteSeleccionado: EquiposIngenierosI | null = null;

  modalMicrolistadoApoyosVisible = false;
  modalMicrolistadoEquiposIngenierosVisible = false;

  //SOLO SE ADMITEN EQUIPOS DE TRANSPORTE (EQUIPO DE COMBATE / EQUIPO DE TRANSPORTE); UN REGISTRO ANTERIOR CON OTRO EQUIPO NO SE DEJA
  //GUARDAR HASTA ELEGIR UNO DE TRANSPORTE:
  get equipoNoEsTransporte(): boolean {
    const equipo = this.equipoTransporteSeleccionado;
    return !!equipo && !esEquipoTransporte(equipo);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] || changes['modo']) {
      const x = this.data;
      this.form.reset({
        registro: String(x?.numRegHistorialEquipTranspApoyObrRedMitigGestRiesgDesast ?? ''),
        placa: String(x?.numeroPlacaEquipoTransporte ?? ''),
        horas: x?.totalHorasEmpleadasEquipTranspApoyObrRedMitigGestRiesgDesast ?? null
      });
      this.ponerApoyo(x?.apoyoObrRedMitigGestRiesgDesastDTO ?? null);
      this.ponerEquipoTransporte(x?.equipoIngenieroDTO ?? null, false);
      //AL MODIFICAR SE MUESTRAN LA CLASIFICACIÓN, SUBCLASIFICACIÓN Y ELEMENTO GUARDADOS EN EL REGISTRO:
      if (x) {
        this.form.patchValue({
          clasificacion: String(x.clasificacionEquipoIngenieroDTO?.nombreClasificacionEquipoIngeniero ?? CLASIFICACION_EQUIPOS_TRANSPORTES),
          subclasificacion: String(x.subclasificacionEquipoIngenieroDTO?.nombreSubclasificacionEquipoIngeniero ?? SUBCLASIFICACION_EQUIPOS_TRANSPORTES),
          elemento: String(x.elementoSubclasificacionEquipoIngenieroDTO?.nombreElementoSubclasificacionEquipoIngeniero ?? '')
        });
      }
      this.modalMicrolistadoApoyosVisible = false;
      this.modalMicrolistadoEquiposIngenierosVisible = false;
      if (this.modo === 'eliminar') this.form.disable();
      else this.form.enable();
      //LOS CAMPOS QUE SE TOMAN DEL APOYO O DEL EQUIPO SIEMPRE QUEDAN BLOQUEADOS:
      ['registro', 'unidadMilitarApoyo', 'entidadSolicitanteApoyo', 'denominacionEquipoTransporte', 'clasificacion', 'subclasificacion', 'elemento', 'linea']
        .forEach(nombreCampo => this.form.get(nombreCampo)?.disable());
    }
  }

  //MICROLISTADO DE APOYOS:
  abrirMicrolistadoApoyos(): void { if (this.modo !== 'eliminar' && !this.guardando) this.modalMicrolistadoApoyosVisible = true; }
  cerrarMicrolistadoApoyos(): void { this.modalMicrolistadoApoyosVisible = false; }

  //RECIBE EL APOYO ELEGIDO EN EL MICROLISTADO Y DEJA SU NÚMERO DE REGISTRO EN LA CAJA DE TEXTO:
  apoyoSeleccionadoDelMicrolistado(apoyo: ApoyosObrRedMitigGestRiesgDesastI): void {
    this.ponerApoyo(apoyo);
    this.form.controls.numeroRegistroApoyo.markAsTouched();
    this.cerrarMicrolistadoApoyos();
  }

  //MICROLISTADO DE EQUIPOS DE TRANSPORTE:
  abrirMicrolistadoEquiposIngenieros(): void { if (this.modo !== 'eliminar' && !this.guardando) this.modalMicrolistadoEquiposIngenierosVisible = true; }
  cerrarMicrolistadoEquiposIngenieros(): void { this.modalMicrolistadoEquiposIngenierosVisible = false; }

  //RECIBE EL EQUIPO ELEGIDO EN EL MICROLISTADO, DEJA SU NÚMERO DE INVENTARIO EN LA CAJA DE TEXTO Y PRECARGA SU PLACA (SI LA TIENE):
  equipoTransporteSeleccionadoDelMicrolistado(equipo: EquiposIngenierosI): void {
    this.ponerEquipoTransporte(equipo, true);
    this.form.controls.numeroInventarioEquipoTransporte.markAsTouched();
    this.cerrarMicrolistadoEquiposIngenieros();
  }

  private ponerApoyo(apoyo: ApoyosObrRedMitigGestRiesgDesastI | null): void {
    this.apoyoSeleccionado = apoyo;
    this.form.patchValue({
      numeroRegistroApoyo: String(apoyo?.codigoRadicadoApoyoObrRedMitigGestRiesgDesast ?? ''),
      unidadMilitarApoyo: String(apoyo?.unidadMilitarDTO?.siglaoAcronimoUnidadMilitar ?? ''),
      entidadSolicitanteApoyo: String(apoyo?.nombreEntidadInstitucionalSolicApoyoObrRedMitigGestRiesgDesast ?? '')
    });
  }

  private ponerEquipoTransporte(equipo: EquiposIngenierosI | null, precargarPlaca: boolean): void {
    this.equipoTransporteSeleccionado = equipo;
    this.form.patchValue({
      numeroInventarioEquipoTransporte: String(equipo?.numeroInventarioEquipoIngeniero ?? ''),
      denominacionEquipoTransporte: String(equipo?.denominacionEquipoIngeniero ?? ''),
      //POR DEFECTO, LA CLASIFICACIÓN Y LA SUBCLASIFICACIÓN DE LOS EQUIPOS DE TRANSPORTE:
      clasificacion: String(equipo?.clasificacionEquipoIngenieroDTO?.nombreClasificacionEquipoIngeniero ?? CLASIFICACION_EQUIPOS_TRANSPORTES),
      subclasificacion: String(equipo?.subclasificacionEquipoIngenieroDTO?.nombreSubclasificacionEquipoIngeniero ?? SUBCLASIFICACION_EQUIPOS_TRANSPORTES),
      elemento: String(equipo?.elementoSubclasificacionEquipoIngenieroDTO?.nombreElementoSubclasificacionEquipoIngeniero ?? ''),
      linea: String(equipo?.elementoSubclasificacionEquipoIngenieroDTO?.lineaEquipoIngenieroDTO?.nombreLineaEquipoIngeniero ?? '')
    });
    if (precargarPlaca) this.form.patchValue({ placa: String(equipo?.numeroPlacaEquipoIngeniero ?? '') });
  }

  campoInvalido(nombreCampo: string): boolean {
    const control = this.form.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  enviar(): void {
    const apoyo = this.apoyoSeleccionado;
    const equipo = this.equipoTransporteSeleccionado;
    if (this.guardando || this.form.invalid || !apoyo || !equipo || !esEquipoTransporte(equipo)) {
      this.form.markAllAsTouched();
      return;
    }
    const valores = this.form.getRawValue();
    this.guardar.emit({
      idHistorialEquipTranspApoyObrRedMitigGestRiesgDesast: this.data?.idHistorialEquipTranspApoyObrRedMitigGestRiesgDesast,
      //AL CREAR SE ENVÍA VACÍO (EL BACKEND LO REEMPLAZA POR EL GENERADO); AL MODIFICAR SE CONSERVA EL QUE YA TIENE:
      numRegHistorialEquipTranspApoyObrRedMitigGestRiesgDesast: this.data?.numRegHistorialEquipTranspApoyObrRedMitigGestRiesgDesast ?? '',
      apoyoObrRedMitigGestRiesgDesastDTO: apoyo,
      clasificacionEquipoIngenieroDTO: equipo.clasificacionEquipoIngenieroDTO,
      subclasificacionEquipoIngenieroDTO: equipo.subclasificacionEquipoIngenieroDTO,
      elementoSubclasificacionEquipoIngenieroDTO: equipo.elementoSubclasificacionEquipoIngenieroDTO,
      equipoIngenieroDTO: equipo,
      numeroPlacaEquipoTransporte: String(valores.placa || '').trim().toUpperCase(),
      totalHorasEmpleadasEquipTranspApoyObrRedMitigGestRiesgDesast: Number(valores.horas)
    });
  }

  confirmar(): void {
    if (this.guardando) return;
    if (this.data?.idHistorialEquipTranspApoyObrRedMitigGestRiesgDesast) this.eliminar.emit(this.data.idHistorialEquipTranspApoyObrRedMitigGestRiesgDesast);
  }
}
