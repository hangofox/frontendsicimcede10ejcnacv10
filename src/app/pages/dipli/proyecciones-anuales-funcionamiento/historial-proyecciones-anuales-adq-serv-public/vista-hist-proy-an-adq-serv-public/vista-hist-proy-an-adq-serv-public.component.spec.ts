import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaHistProyAnAdqServPublicComponent } from './vista-hist-proy-an-adq-serv-public.component';

describe('VistaHistProyAnAdqServPublicComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaHistProyAnAdqServPublicComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaHistProyAnAdqServPublicComponent).componentInstance).toBeTruthy();
  });
});
