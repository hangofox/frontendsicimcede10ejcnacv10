import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProyPlAnEquipSubsComponent } from './add-upd-del-proy-pl-an-equip-subs.component';

describe('AddUpdDelProyPlAnEquipSubsComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProyPlAnEquipSubsComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProyPlAnEquipSubsComponent).componentInstance).toBeTruthy();
  });
});
