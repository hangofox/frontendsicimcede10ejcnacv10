import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HistorialProyeccionesAnualesAdqPapeleriasService } from './historial-proyecciones-anuales-adq-papelerias.service';

describe('HistorialProyeccionesAnualesAdqPapeleriasService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(HistorialProyeccionesAnualesAdqPapeleriasService)).toBeTruthy();
  });
});
