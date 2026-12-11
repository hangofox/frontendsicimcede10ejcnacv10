import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesPlanesAnualesAsegBienesService } from './proyecciones-planes-anuales-aseg-bienes.service';

describe('ProyeccionesPlanesAnualesAsegBienesService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesPlanesAnualesAsegBienesService)).toBeTruthy();
  });
});
