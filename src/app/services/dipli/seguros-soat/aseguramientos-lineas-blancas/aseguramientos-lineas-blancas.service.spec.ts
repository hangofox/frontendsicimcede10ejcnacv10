import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AseguramientosLineasBlancasService } from './aseguramientos-lineas-blancas.service';

describe('AseguramientosLineasBlancasService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(AseguramientosLineasBlancasService)).toBeTruthy();
  });
});
