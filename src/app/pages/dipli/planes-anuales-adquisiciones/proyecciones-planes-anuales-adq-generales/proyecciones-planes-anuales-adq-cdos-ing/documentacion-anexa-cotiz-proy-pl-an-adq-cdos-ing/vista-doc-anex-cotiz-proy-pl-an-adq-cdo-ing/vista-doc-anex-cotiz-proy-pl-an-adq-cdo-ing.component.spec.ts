import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaDocAnexCotizProyPlAnAdqCdoIngComponent } from './vista-doc-anex-cotiz-proy-pl-an-adq-cdo-ing.component';

describe('VistaDocAnexCotizProyPlAnAdqCdoIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaDocAnexCotizProyPlAnAdqCdoIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaDocAnexCotizProyPlAnAdqCdoIngComponent).componentInstance).toBeTruthy();
  });
});
