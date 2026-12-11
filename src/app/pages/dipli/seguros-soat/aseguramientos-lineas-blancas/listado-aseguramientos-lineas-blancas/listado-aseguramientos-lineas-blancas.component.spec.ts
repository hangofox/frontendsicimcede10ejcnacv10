import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoAseguramientosLineasBlancasComponent } from './listado-aseguramientos-lineas-blancas.component';

describe('ListadoAseguramientosLineasBlancasComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoAseguramientosLineasBlancasComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoAseguramientosLineasBlancasComponent).componentInstance).toBeTruthy();
  });
});
