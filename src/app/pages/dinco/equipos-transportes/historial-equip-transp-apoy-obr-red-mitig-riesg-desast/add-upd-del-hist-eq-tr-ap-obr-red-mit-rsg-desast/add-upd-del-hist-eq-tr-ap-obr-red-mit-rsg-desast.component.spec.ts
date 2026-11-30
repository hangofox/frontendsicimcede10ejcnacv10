import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AddUpdDelHistEqTrApObrRedMitRsgDesastComponent } from './add-upd-del-hist-eq-tr-ap-obr-red-mit-rsg-desast.component';

describe('AddUpdDelHistEqTrApObrRedMitRsgDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [AddUpdDelHistEqTrApObrRedMitRsgDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(AddUpdDelHistEqTrApObrRedMitRsgDesastComponent).componentInstance).toBeTruthy();
  });
});
