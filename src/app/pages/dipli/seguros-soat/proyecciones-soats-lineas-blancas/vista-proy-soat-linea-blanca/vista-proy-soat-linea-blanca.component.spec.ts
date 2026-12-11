import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProySoatLineaBlancaComponent } from './vista-proy-soat-linea-blanca.component';

describe('VistaProySoatLineaBlancaComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProySoatLineaBlancaComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProySoatLineaBlancaComponent).componentInstance).toBeTruthy();
  });
});
