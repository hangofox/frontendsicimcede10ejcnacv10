import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaHistProyAnMultaYSancComponent } from './vista-hist-proy-an-multa-y-sanc.component';

describe('VistaHistProyAnMultaYSancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaHistProyAnMultaYSancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaHistProyAnMultaYSancComponent).componentInstance).toBeTruthy();
  });
});
