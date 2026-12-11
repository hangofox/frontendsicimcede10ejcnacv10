import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelAseguramientoLineaBlancaComponent } from './add-upd-del-aseguramiento-linea-blanca.component';

describe('AddUpdDelAseguramientoLineaBlancaComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelAseguramientoLineaBlancaComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelAseguramientoLineaBlancaComponent).componentInstance).toBeTruthy();
  });
});
