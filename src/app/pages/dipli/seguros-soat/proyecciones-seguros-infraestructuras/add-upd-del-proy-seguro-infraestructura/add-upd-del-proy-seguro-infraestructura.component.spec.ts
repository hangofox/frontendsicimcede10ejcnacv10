import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProySeguroInfraestructuraComponent } from './add-upd-del-proy-seguro-infraestructura.component';

describe('AddUpdDelProySeguroInfraestructuraComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProySeguroInfraestructuraComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProySeguroInfraestructuraComponent).componentInstance).toBeTruthy();
  });
});
