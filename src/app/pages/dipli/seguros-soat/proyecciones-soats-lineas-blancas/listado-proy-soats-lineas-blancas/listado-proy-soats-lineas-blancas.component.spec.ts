import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProySoatsLineasBlancasComponent } from './listado-proy-soats-lineas-blancas.component';

describe('ListadoProySoatsLineasBlancasComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProySoatsLineasBlancasComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProySoatsLineasBlancasComponent).componentInstance).toBeTruthy();
  });
});
