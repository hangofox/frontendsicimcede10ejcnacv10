import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelInclusionSegEquipIngComponent } from './add-upd-del-inclusion-seg-equip-ing.component';

describe('AddUpdDelInclusionSegEquipIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelInclusionSegEquipIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelInclusionSegEquipIngComponent).componentInstance).toBeTruthy();
  });
});
