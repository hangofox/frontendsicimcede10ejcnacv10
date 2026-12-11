import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TiposContratosSegurosInfraestructurasService } from './tipos-contratos-seguros-infraestructuras.service';

describe('TiposContratosSegurosInfraestructurasService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(TiposContratosSegurosInfraestructurasService)).toBeTruthy();
  });
});
