import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProyPlAnAsegBienComponent } from './add-upd-del-proy-pl-an-aseg-bien.component';

describe('AddUpdDelProyPlAnAsegBienComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProyPlAnAsegBienComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProyPlAnAsegBienComponent).componentInstance).toBeTruthy();
  });
});
