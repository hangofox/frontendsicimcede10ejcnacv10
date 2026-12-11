import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoDocAnexCotizProySoatsLinBlancComponent } from './listado-doc-anex-cotiz-proy-soats-lin-blanc.component';

describe('ListadoDocAnexCotizProySoatsLinBlancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoDocAnexCotizProySoatsLinBlancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoDocAnexCotizProySoatsLinBlancComponent).componentInstance).toBeTruthy();
  });
});
