import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProyPlAnArrendamientoComponent } from './add-upd-del-proy-pl-an-arrendamiento.component';

describe('AddUpdDelProyPlAnArrendamientoComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProyPlAnArrendamientoComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProyPlAnArrendamientoComponent).componentInstance).toBeTruthy();
  });
});
