import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { InclusionesSegurosInfraestructurasService } from './inclusiones-seguros-infraestructuras.service';

describe('InclusionesSegurosInfraestructurasService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(InclusionesSegurosInfraestructurasService)).toBeTruthy();
  });
});
