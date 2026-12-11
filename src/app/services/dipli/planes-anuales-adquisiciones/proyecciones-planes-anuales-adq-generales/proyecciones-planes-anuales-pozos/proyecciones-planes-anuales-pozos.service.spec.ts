import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesPlanesAnualesPozosService } from './proyecciones-planes-anuales-pozos.service';

describe('ProyeccionesPlanesAnualesPozosService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesPlanesAnualesPozosService)).toBeTruthy();
  });
});
