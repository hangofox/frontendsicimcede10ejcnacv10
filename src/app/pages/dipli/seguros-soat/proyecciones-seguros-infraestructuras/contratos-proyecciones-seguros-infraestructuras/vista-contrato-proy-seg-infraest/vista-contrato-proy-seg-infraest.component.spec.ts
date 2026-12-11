import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaContratoProySegInfraestComponent } from './vista-contrato-proy-seg-infraest.component';

describe('VistaContratoProySegInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaContratoProySegInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaContratoProySegInfraestComponent).componentInstance).toBeTruthy();
  });
});
