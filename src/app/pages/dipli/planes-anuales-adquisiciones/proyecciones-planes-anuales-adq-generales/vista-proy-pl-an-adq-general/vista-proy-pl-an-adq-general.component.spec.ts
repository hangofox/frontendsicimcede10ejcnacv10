import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProyPlAnAdqGeneralComponent } from './vista-proy-pl-an-adq-general.component';

describe('VistaProyPlAnAdqGeneralComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProyPlAnAdqGeneralComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProyPlAnAdqGeneralComponent).componentInstance).toBeTruthy();
  });
});
