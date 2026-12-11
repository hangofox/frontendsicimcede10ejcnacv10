import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelAseguramientoEquipoIngenieroComponent } from './add-upd-del-aseguramiento-equipo-ingeniero.component';

describe('AddUpdDelAseguramientoEquipoIngenieroComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelAseguramientoEquipoIngenieroComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelAseguramientoEquipoIngenieroComponent).componentInstance).toBeTruthy();
  });
});
