import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaInclusionSegLinBlancComponent } from './vista-inclusion-seg-lin-blanc.component';

describe('VistaInclusionSegLinBlancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaInclusionSegLinBlancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaInclusionSegLinBlancComponent).componentInstance).toBeTruthy();
  });
});
