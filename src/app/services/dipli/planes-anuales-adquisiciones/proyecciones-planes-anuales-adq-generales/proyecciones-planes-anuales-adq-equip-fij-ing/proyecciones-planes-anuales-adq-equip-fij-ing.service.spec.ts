import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesPlanesAnualesAdqEquipFijIngService } from './proyecciones-planes-anuales-adq-equip-fij-ing.service';

describe('ProyeccionesPlanesAnualesAdqEquipFijIngService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesPlanesAnualesAdqEquipFijIngService)).toBeTruthy();
  });
});
