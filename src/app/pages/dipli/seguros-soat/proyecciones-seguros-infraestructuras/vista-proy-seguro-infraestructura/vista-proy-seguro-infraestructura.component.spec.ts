import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProySeguroInfraestructuraComponent } from './vista-proy-seguro-infraestructura.component';

describe('VistaProySeguroInfraestructuraComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProySeguroInfraestructuraComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProySeguroInfraestructuraComponent).componentInstance).toBeTruthy();
  });
});
