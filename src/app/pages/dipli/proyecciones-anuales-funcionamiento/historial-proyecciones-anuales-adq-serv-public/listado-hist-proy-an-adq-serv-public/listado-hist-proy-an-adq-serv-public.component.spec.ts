import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoHistProyAnAdqServPublicComponent } from './listado-hist-proy-an-adq-serv-public.component';

describe('ListadoHistProyAnAdqServPublicComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoHistProyAnAdqServPublicComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoHistProyAnAdqServPublicComponent).componentInstance).toBeTruthy();
  });
});
