import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProyPlAnArrendamientosComponent } from './listado-proy-pl-an-arrendamientos.component';

describe('ListadoProyPlAnArrendamientosComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProyPlAnArrendamientosComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProyPlAnArrendamientosComponent).componentInstance).toBeTruthy();
  });
});
