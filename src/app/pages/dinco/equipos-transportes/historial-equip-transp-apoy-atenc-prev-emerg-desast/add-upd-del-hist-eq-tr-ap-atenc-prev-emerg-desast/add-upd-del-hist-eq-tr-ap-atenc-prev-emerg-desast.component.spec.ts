import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AddUpdDelHistEqTrApAtencPrevEmergDesastComponent } from './add-upd-del-hist-eq-tr-ap-atenc-prev-emerg-desast.component';

describe('AddUpdDelHistEqTrApAtencPrevEmergDesastComponent', () => {
  it('debe crearse', async () => {
    await TestBed.configureTestingModule({
      imports: [AddUpdDelHistEqTrApAtencPrevEmergDesastComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    expect(TestBed.createComponent(AddUpdDelHistEqTrApAtencPrevEmergDesastComponent).componentInstance).toBeTruthy();
  });
});
