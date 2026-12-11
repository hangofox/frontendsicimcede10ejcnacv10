import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoHistProyAnMultasYSancComponent } from './listado-hist-proy-an-multas-y-sanc.component';

describe('ListadoHistProyAnMultasYSancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoHistProyAnMultasYSancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoHistProyAnMultasYSancComponent).componentInstance).toBeTruthy();
  });
});
