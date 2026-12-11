import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProyPlAnAdqCdosIngComponent } from './listado-proy-pl-an-adq-cdos-ing.component';

describe('ListadoProyPlAnAdqCdosIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProyPlAnAdqCdosIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProyPlAnAdqCdosIngComponent).componentInstance).toBeTruthy();
  });
});
