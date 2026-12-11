import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelInclusionSegInfraestComponent } from './add-upd-del-inclusion-seg-infraest.component';

describe('AddUpdDelInclusionSegInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelInclusionSegInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelInclusionSegInfraestComponent).componentInstance).toBeTruthy();
  });
});
