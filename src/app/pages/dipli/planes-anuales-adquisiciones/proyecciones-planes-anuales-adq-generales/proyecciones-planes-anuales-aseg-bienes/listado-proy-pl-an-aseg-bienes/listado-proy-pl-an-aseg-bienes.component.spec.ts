import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProyPlAnAsegBienesComponent } from './listado-proy-pl-an-aseg-bienes.component';

describe('ListadoProyPlAnAsegBienesComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProyPlAnAsegBienesComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProyPlAnAsegBienesComponent).componentInstance).toBeTruthy();
  });
});
