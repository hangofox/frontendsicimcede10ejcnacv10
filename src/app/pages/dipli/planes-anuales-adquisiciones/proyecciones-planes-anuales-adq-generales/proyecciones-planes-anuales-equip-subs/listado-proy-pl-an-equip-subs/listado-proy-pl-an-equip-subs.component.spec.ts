import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProyPlAnEquipSubsComponent } from './listado-proy-pl-an-equip-subs.component';

describe('ListadoProyPlAnEquipSubsComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProyPlAnEquipSubsComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProyPlAnEquipSubsComponent).componentInstance).toBeTruthy();
  });
});
