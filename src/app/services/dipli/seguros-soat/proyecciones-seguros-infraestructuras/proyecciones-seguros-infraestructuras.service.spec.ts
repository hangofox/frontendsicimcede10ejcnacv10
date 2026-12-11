import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesSegurosInfraestructurasService } from './proyecciones-seguros-infraestructuras.service';

describe('ProyeccionesSegurosInfraestructurasService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesSegurosInfraestructurasService)).toBeTruthy();
  });
});
