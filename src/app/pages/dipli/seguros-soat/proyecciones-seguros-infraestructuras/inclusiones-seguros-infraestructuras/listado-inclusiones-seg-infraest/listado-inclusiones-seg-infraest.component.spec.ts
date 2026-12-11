import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoInclusionesSegInfraestComponent } from './listado-inclusiones-seg-infraest.component';

describe('ListadoInclusionesSegInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoInclusionesSegInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoInclusionesSegInfraestComponent).componentInstance).toBeTruthy();
  });
});
