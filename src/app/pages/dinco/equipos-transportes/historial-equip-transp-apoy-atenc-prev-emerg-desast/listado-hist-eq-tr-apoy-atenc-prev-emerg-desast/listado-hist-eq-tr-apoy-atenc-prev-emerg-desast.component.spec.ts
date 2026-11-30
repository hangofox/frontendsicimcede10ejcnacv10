import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ListadoHistEqTrApoyAtencPrevEmergDesastComponent } from './listado-hist-eq-tr-apoy-atenc-prev-emerg-desast.component';

describe('ListadoHistEqTrApoyAtencPrevEmergDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoHistEqTrApoyAtencPrevEmergDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    }).compileComponents();

    expect(TestBed.createComponent(ListadoHistEqTrApoyAtencPrevEmergDesastComponent).componentInstance).toBeTruthy();
  });
});
