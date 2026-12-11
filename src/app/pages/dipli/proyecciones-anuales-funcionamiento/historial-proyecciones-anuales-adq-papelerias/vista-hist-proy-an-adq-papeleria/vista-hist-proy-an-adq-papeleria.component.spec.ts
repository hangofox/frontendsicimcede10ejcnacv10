import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaHistProyAnAdqPapeleriaComponent } from './vista-hist-proy-an-adq-papeleria.component';

describe('VistaHistProyAnAdqPapeleriaComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaHistProyAnAdqPapeleriaComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaHistProyAnAdqPapeleriaComponent).componentInstance).toBeTruthy();
  });
});
