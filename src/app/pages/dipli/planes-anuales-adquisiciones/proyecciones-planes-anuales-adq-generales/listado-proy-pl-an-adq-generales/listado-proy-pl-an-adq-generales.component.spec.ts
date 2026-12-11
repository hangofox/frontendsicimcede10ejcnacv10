import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProyPlAnAdqGeneralesComponent } from './listado-proy-pl-an-adq-generales.component';

describe('ListadoProyPlAnAdqGeneralesComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProyPlAnAdqGeneralesComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProyPlAnAdqGeneralesComponent).componentInstance).toBeTruthy();
  });
});
