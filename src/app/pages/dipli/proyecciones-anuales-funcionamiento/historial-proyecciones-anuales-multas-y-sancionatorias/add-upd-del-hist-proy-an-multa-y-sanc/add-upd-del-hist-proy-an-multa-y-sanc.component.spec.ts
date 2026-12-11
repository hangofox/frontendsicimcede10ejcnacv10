import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelHistProyAnMultaYSancComponent } from './add-upd-del-hist-proy-an-multa-y-sanc.component';

describe('AddUpdDelHistProyAnMultaYSancComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelHistProyAnMultaYSancComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelHistProyAnMultaYSancComponent).componentInstance).toBeTruthy();
  });
});
