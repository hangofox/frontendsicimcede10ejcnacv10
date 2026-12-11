import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProySegurosInfraestructurasComponent } from './listado-proy-seguros-infraestructuras.component';

describe('ListadoProySegurosInfraestructurasComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProySegurosInfraestructurasComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProySegurosInfraestructurasComponent).componentInstance).toBeTruthy();
  });
});
