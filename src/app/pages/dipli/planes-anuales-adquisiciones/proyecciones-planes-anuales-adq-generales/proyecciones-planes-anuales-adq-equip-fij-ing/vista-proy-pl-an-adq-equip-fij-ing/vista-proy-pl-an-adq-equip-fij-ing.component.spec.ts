import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VistaProyPlAnAdqEquipFijIngComponent } from './vista-proy-pl-an-adq-equip-fij-ing.component';

describe('VistaProyPlAnAdqEquipFijIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [VistaProyPlAnAdqEquipFijIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(VistaProyPlAnAdqEquipFijIngComponent).componentInstance).toBeTruthy();
  });
});
