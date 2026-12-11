import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ContratosProyeccionesSegurosInfraestructurasService } from './contratos-proyecciones-seguros-infraestructuras.service';

describe('ContratosProyeccionesSegurosInfraestructurasService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ContratosProyeccionesSegurosInfraestructurasService)).toBeTruthy();
  });
});
