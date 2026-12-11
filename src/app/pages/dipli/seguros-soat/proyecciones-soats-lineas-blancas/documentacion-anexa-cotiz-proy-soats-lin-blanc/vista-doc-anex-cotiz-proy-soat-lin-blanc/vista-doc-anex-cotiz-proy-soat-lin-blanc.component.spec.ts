import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaDocAnexCotizProySoatLinBlancComponent } from './vista-doc-anex-cotiz-proy-soat-lin-blanc.component';

describe('VistaDocAnexCotizProySoatLinBlancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaDocAnexCotizProySoatLinBlancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaDocAnexCotizProySoatLinBlancComponent).componentInstance).toBeTruthy();
  });
});
