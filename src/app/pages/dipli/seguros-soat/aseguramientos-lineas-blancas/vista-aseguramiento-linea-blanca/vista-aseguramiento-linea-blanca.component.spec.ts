import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaAseguramientoLineaBlancaComponent } from './vista-aseguramiento-linea-blanca.component';

describe('VistaAseguramientoLineaBlancaComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaAseguramientoLineaBlancaComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaAseguramientoLineaBlancaComponent).componentInstance).toBeTruthy();
  });
});
