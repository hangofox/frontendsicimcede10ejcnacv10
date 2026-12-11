import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaHistProyAnAseoLimpInfraestComponent } from './vista-hist-proy-an-aseo-limp-infraest.component';

describe('VistaHistProyAnAseoLimpInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaHistProyAnAseoLimpInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaHistProyAnAseoLimpInfraestComponent).componentInstance).toBeTruthy();
  });
});
