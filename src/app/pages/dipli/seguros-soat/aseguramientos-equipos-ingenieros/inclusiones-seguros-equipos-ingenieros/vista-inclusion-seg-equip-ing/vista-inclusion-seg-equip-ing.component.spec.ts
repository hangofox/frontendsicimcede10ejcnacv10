import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaInclusionSegEquipIngComponent } from './vista-inclusion-seg-equip-ing.component';

describe('VistaInclusionSegEquipIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaInclusionSegEquipIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaInclusionSegEquipIngComponent).componentInstance).toBeTruthy();
  });
});
