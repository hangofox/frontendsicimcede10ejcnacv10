import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProyPlAnAsegBienComponent } from './vista-proy-pl-an-aseg-bien.component';

describe('VistaProyPlAnAsegBienComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProyPlAnAsegBienComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProyPlAnAsegBienComponent).componentInstance).toBeTruthy();
  });
});
