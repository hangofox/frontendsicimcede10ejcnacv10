import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DestinacionesMantenimientosCdosIngService } from './destinaciones-mantenimientos-cdos-ing.service';

describe('DestinacionesMantenimientosCdosIngService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(DestinacionesMantenimientosCdosIngService)).toBeTruthy();
  });
});
