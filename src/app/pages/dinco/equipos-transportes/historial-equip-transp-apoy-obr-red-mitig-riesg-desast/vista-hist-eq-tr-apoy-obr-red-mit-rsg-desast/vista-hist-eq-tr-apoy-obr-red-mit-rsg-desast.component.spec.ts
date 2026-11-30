import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { VistaHistEqTrApoyObrRedMitRsgDesastComponent } from './vista-hist-eq-tr-apoy-obr-red-mit-rsg-desast.component';

describe('VistaHistEqTrApoyObrRedMitRsgDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [VistaHistEqTrApoyObrRedMitRsgDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(VistaHistEqTrApoyObrRedMitRsgDesastComponent).componentInstance).toBeTruthy();
  });
});
