import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProyPlAnAdqInfraestComponent } from './listado-proy-pl-an-adq-infraest.component';

describe('ListadoProyPlAnAdqInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProyPlAnAdqInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProyPlAnAdqInfraestComponent).componentInstance).toBeTruthy();
  });
});
