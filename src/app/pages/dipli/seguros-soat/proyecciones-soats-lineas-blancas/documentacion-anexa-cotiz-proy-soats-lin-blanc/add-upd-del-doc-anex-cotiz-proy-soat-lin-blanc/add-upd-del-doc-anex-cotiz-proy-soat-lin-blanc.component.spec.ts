import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelDocAnexCotizProySoatLinBlancComponent } from './add-upd-del-doc-anex-cotiz-proy-soat-lin-blanc.component';

describe('AddUpdDelDocAnexCotizProySoatLinBlancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelDocAnexCotizProySoatLinBlancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelDocAnexCotizProySoatLinBlancComponent).componentInstance).toBeTruthy();
  });
});
