import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MicrolistadoInfraestructurasComponent } from './microlistado-infraestructuras.component';

describe('MicrolistadoInfraestructurasComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [MicrolistadoInfraestructurasComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(MicrolistadoInfraestructurasComponent).componentInstance).toBeTruthy();
  });
});
