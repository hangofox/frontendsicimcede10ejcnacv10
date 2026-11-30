import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ListadoHistEqTrApoyObrRedMitRsgDesastComponent } from './listado-hist-eq-tr-apoy-obr-red-mit-rsg-desast.component';

describe('ListadoHistEqTrApoyObrRedMitRsgDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoHistEqTrApoyObrRedMitRsgDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    }).compileComponents();

    expect(TestBed.createComponent(ListadoHistEqTrApoyObrRedMitRsgDesastComponent).componentInstance).toBeTruthy();
  });
});
