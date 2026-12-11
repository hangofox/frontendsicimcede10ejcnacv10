import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesPlanesAnualesAdqCdosIngService } from './proyecciones-planes-anuales-adq-cdos-ing.service';

describe('ProyeccionesPlanesAnualesAdqCdosIngService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesPlanesAnualesAdqCdosIngService)).toBeTruthy();
  });
});
