import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoProyPlAnAdqEquipFijIngComponent } from './listado-proy-pl-an-adq-equip-fij-ing.component';

describe('ListadoProyPlAnAdqEquipFijIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoProyPlAnAdqEquipFijIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoProyPlAnAdqEquipFijIngComponent).componentInstance).toBeTruthy();
  });
});
