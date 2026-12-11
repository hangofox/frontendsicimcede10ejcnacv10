import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ListadoInclusionesSegEquipIngComponent } from './listado-inclusiones-seg-equip-ing.component';

describe('ListadoInclusionesSegEquipIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ListadoInclusionesSegEquipIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(ListadoInclusionesSegEquipIngComponent).componentInstance).toBeTruthy();
  });
});
