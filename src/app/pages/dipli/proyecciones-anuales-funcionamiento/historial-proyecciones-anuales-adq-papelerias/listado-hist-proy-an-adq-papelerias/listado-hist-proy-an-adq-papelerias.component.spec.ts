import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoHistProyAnAdqPapeleriasComponent } from './listado-hist-proy-an-adq-papelerias.component';

describe('ListadoHistProyAnAdqPapeleriasComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoHistProyAnAdqPapeleriasComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoHistProyAnAdqPapeleriasComponent).componentInstance).toBeTruthy();
  });
});
