import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AseguramientosEquiposIngenierosService } from './aseguramientos-equipos-ingenieros.service';

describe('AseguramientosEquiposIngenierosService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(AseguramientosEquiposIngenierosService)).toBeTruthy();
  });
});
