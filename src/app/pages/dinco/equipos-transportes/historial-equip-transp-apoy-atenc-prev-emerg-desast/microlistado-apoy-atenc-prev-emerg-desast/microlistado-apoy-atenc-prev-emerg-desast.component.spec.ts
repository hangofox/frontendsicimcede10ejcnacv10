import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MicrolistadoApoyAtencPrevEmergDesastComponent } from './microlistado-apoy-atenc-prev-emerg-desast.component';

describe('MicrolistadoApoyAtencPrevEmergDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [MicrolistadoApoyAtencPrevEmergDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(MicrolistadoApoyAtencPrevEmergDesastComponent).componentInstance).toBeTruthy();
  });
});
