import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoInclusionesSegLinBlancComponent } from './listado-inclusiones-seg-lin-blanc.component';

describe('ListadoInclusionesSegLinBlancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoInclusionesSegLinBlancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoInclusionesSegLinBlancComponent).componentInstance).toBeTruthy();
  });
});
