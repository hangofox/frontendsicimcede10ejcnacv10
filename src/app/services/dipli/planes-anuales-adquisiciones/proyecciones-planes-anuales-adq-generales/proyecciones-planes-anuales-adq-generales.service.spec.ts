import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesPlanesAnualesAdqGeneralesService } from './proyecciones-planes-anuales-adq-generales.service';

describe('ProyeccionesPlanesAnualesAdqGeneralesService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesPlanesAnualesAdqGeneralesService)).toBeTruthy();
  });
});
