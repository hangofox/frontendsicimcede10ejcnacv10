import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProyPlAnAdqInfraestComponent } from './vista-proy-pl-an-adq-infraest.component';

describe('VistaProyPlAnAdqInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProyPlAnAdqInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProyPlAnAdqInfraestComponent).componentInstance).toBeTruthy();
  });
});
