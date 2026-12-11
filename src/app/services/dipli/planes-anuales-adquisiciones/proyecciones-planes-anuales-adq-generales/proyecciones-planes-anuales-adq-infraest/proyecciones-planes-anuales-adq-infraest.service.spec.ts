import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesPlanesAnualesAdqInfraestService } from './proyecciones-planes-anuales-adq-infraest.service';

describe('ProyeccionesPlanesAnualesAdqInfraestService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesPlanesAnualesAdqInfraestService)).toBeTruthy();
  });
});
