import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoAseguramientosEquiposIngenierosComponent } from './listado-aseguramientos-equipos-ingenieros.component';

describe('ListadoAseguramientosEquiposIngenierosComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoAseguramientosEquiposIngenierosComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoAseguramientosEquiposIngenierosComponent).componentInstance).toBeTruthy();
  });
});
