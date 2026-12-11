import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoContratosProySegInfraestComponent } from './listado-contratos-proy-seg-infraest.component';

describe('ListadoContratosProySegInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoContratosProySegInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoContratosProySegInfraestComponent).componentInstance).toBeTruthy();
  });
});
