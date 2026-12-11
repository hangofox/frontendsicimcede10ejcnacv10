import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoDocAnexCotizProyPlAnAdqCdosIngComponent } from './listado-doc-anex-cotiz-proy-pl-an-adq-cdos-ing.component';

describe('ListadoDocAnexCotizProyPlAnAdqCdosIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoDocAnexCotizProyPlAnAdqCdosIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoDocAnexCotizProyPlAnAdqCdosIngComponent).componentInstance).toBeTruthy();
  });
});
