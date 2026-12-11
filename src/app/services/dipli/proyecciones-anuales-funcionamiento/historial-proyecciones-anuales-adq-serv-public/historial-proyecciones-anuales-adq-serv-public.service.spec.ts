import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HistorialProyeccionesAnualesAdqServPublicService } from './historial-proyecciones-anuales-adq-serv-public.service';

describe('HistorialProyeccionesAnualesAdqServPublicService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(HistorialProyeccionesAnualesAdqServPublicService)).toBeTruthy();
  });
});
