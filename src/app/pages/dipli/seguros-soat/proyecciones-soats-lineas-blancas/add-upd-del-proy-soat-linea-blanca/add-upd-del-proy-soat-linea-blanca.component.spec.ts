import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProySoatLineaBlancaComponent } from './add-upd-del-proy-soat-linea-blanca.component';

describe('AddUpdDelProySoatLineaBlancaComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProySoatLineaBlancaComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProySoatLineaBlancaComponent).componentInstance).toBeTruthy();
  });
});
