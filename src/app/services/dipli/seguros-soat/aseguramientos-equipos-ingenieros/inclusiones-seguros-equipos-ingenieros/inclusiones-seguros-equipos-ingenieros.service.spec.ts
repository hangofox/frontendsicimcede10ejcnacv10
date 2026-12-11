import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { InclusionesSegurosEquiposIngenierosService } from './inclusiones-seguros-equipos-ingenieros.service';

describe('InclusionesSegurosEquiposIngenierosService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(InclusionesSegurosEquiposIngenierosService)).toBeTruthy();
  });
});
