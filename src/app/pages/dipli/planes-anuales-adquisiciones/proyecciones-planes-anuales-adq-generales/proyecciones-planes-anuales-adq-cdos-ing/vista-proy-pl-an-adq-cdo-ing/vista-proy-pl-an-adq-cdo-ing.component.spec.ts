import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProyPlAnAdqCdoIngComponent } from './vista-proy-pl-an-adq-cdo-ing.component';

describe('VistaProyPlAnAdqCdoIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProyPlAnAdqCdoIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProyPlAnAdqCdoIngComponent).componentInstance).toBeTruthy();
  });
});
