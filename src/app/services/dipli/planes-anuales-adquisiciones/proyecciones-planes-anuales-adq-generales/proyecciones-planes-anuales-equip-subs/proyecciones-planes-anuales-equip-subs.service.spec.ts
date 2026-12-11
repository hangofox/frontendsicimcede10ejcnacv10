import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProyeccionesPlanesAnualesEquipSubsService } from './proyecciones-planes-anuales-equip-subs.service';

describe('ProyeccionesPlanesAnualesEquipSubsService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(ProyeccionesPlanesAnualesEquipSubsService)).toBeTruthy();
  });
});
