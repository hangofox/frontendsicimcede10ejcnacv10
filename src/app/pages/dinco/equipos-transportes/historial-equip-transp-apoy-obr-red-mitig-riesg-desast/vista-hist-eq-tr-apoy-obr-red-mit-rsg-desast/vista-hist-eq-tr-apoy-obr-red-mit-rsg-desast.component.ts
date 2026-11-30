import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { HistorialEquipTranspApoyObrRedMitigGestRiesgDesastI } from '../../../../../interfaces/dinco/equipos-transportes/historial-equip-transp-apoy-obr-red-mitig-riesg-desast/historial-equip-transp-apoy-obr-red-mitig-riesg-desast.interface';

@Component({
  selector: 'app-vista-hist-eq-tr-apoy-obr-red-mit-rsg-desast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vista-hist-eq-tr-apoy-obr-red-mit-rsg-desast.component.html',
  styleUrl: './vista-hist-eq-tr-apoy-obr-red-mit-rsg-desast.component.scss'
})
export class VistaHistEqTrApoyObrRedMitRsgDesastComponent {
  @Input() data: HistorialEquipTranspApoyObrRedMitigGestRiesgDesastI | null = null;
  @Output() cerrarModal = new EventEmitter<void>();
}
