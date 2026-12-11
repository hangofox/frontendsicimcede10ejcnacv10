import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaInclusionSegInfraestComponent } from './vista-inclusion-seg-infraest.component';

describe('VistaInclusionSegInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaInclusionSegInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaInclusionSegInfraestComponent).componentInstance).toBeTruthy();
  });
});
