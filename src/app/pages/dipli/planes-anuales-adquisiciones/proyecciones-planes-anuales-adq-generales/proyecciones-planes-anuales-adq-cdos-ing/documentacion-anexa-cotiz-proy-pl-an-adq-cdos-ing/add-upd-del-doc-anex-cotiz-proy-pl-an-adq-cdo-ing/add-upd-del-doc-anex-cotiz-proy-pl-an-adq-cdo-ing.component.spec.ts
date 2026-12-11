import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelDocAnexCotizProyPlAnAdqCdoIngComponent } from './add-upd-del-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component';

describe('AddUpdDelDocAnexCotizProyPlAnAdqCdoIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelDocAnexCotizProyPlAnAdqCdoIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelDocAnexCotizProyPlAnAdqCdoIngComponent).componentInstance).toBeTruthy();
  });
});
