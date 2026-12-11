import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProyPlAnArrendamientoComponent } from './vista-proy-pl-an-arrendamiento.component';

describe('VistaProyPlAnArrendamientoComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProyPlAnArrendamientoComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProyPlAnArrendamientoComponent).componentInstance).toBeTruthy();
  });
});
