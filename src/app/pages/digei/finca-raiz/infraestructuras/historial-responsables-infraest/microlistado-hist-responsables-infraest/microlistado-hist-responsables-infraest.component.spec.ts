import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MicrolistadoHistResponsablesInfraestComponent } from './microlistado-hist-responsables-infraest.component';

describe('MicrolistadoHistResponsablesInfraestComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [MicrolistadoHistResponsablesInfraestComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(MicrolistadoHistResponsablesInfraestComponent).componentInstance).toBeTruthy();
  });
});
