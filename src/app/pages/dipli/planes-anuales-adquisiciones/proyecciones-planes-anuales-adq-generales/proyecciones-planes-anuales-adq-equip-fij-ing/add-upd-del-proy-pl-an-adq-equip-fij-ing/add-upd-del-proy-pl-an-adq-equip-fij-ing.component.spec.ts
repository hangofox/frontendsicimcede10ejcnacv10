import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProyPlAnAdqEquipFijIngComponent } from './add-upd-del-proy-pl-an-adq-equip-fij-ing.component';

describe('AddUpdDelProyPlAnAdqEquipFijIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProyPlAnAdqEquipFijIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProyPlAnAdqEquipFijIngComponent).componentInstance).toBeTruthy();
  });
});
