import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelHistProyAnAdqServPublicComponent } from './add-upd-del-hist-proy-an-adq-serv-public.component';

describe('AddUpdDelHistProyAnAdqServPublicComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelHistProyAnAdqServPublicComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelHistProyAnAdqServPublicComponent).componentInstance).toBeTruthy();
  });
});
