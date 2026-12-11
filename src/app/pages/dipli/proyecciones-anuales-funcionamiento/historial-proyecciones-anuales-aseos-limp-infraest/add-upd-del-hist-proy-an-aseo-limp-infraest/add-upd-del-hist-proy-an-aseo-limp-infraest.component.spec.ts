import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelHistProyAnAseoLimpInfraestComponent } from './add-upd-del-hist-proy-an-aseo-limp-infraest.component';

describe('AddUpdDelHistProyAnAseoLimpInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelHistProyAnAseoLimpInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelHistProyAnAseoLimpInfraestComponent).componentInstance).toBeTruthy();
  });
});
