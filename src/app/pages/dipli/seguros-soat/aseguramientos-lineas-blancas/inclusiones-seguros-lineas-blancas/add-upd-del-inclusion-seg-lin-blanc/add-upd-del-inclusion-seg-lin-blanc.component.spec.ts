import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelInclusionSegLinBlancComponent } from './add-upd-del-inclusion-seg-lin-blanc.component';

describe('AddUpdDelInclusionSegLinBlancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelInclusionSegLinBlancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelInclusionSegLinBlancComponent).componentInstance).toBeTruthy();
  });
});
