import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MicrolistadoEquiposIngenierosComponent } from './microlistado-equipos-ingenieros.component';

describe('MicrolistadoEquiposIngenierosComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [MicrolistadoEquiposIngenierosComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(MicrolistadoEquiposIngenierosComponent).componentInstance).toBeTruthy();
  });
});
