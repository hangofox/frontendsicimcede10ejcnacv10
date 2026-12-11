import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HistorialProyeccionesAnualesAseosLimpInfraestService } from './historial-proyecciones-anuales-aseos-limp-infraest.service';

describe('HistorialProyeccionesAnualesAseosLimpInfraestService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(HistorialProyeccionesAnualesAseosLimpInfraestService)).toBeTruthy();
  });
});
