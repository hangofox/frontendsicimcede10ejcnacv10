import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TiposMantenimientosPozosService } from './tipos-mantenimientos-pozos.service';

describe('TiposMantenimientosPozosService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(TiposMantenimientosPozosService)).toBeTruthy();
  });
});
