import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MicrolistadoApoyObrRedMitigGestRsgDesastComponent } from './microlistado-apoy-obr-red-mitig-gest-rsg-desast.component';

describe('MicrolistadoApoyObrRedMitigGestRsgDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [MicrolistadoApoyObrRedMitigGestRsgDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(MicrolistadoApoyObrRedMitigGestRsgDesastComponent).componentInstance).toBeTruthy();
  });
});
