import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { VistaHistEqTrApoyAtencPrevEmergDesastComponent } from './vista-hist-eq-tr-apoy-atenc-prev-emerg-desast.component';

describe('VistaHistEqTrApoyAtencPrevEmergDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [VistaHistEqTrApoyAtencPrevEmergDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(VistaHistEqTrApoyAtencPrevEmergDesastComponent).componentInstance).toBeTruthy();
  });
});
