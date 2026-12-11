import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoHistProyAnAseosLimpInfraestComponent } from './listado-hist-proy-an-aseos-limp-infraest.component';

describe('ListadoHistProyAnAseosLimpInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoHistProyAnAseosLimpInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoHistProyAnAseosLimpInfraestComponent).componentInstance).toBeTruthy();
  });
});
