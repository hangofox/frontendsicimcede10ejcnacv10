import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HistorialProyeccionesAnualesMultasYSancionatoriasService } from './historial-proyecciones-anuales-multas-y-sancionatorias.service';

describe('HistorialProyeccionesAnualesMultasYSancionatoriasService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(HistorialProyeccionesAnualesMultasYSancionatoriasService)).toBeTruthy();
  });
});
