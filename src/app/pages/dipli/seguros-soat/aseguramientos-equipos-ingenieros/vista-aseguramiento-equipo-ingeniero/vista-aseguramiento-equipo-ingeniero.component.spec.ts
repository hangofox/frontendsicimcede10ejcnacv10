import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaAseguramientoEquipoIngenieroComponent } from './vista-aseguramiento-equipo-ingeniero.component';

describe('VistaAseguramientoEquipoIngenieroComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaAseguramientoEquipoIngenieroComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaAseguramientoEquipoIngenieroComponent).componentInstance).toBeTruthy();
  });
});
