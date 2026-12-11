import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelHistProyAnAdqPapeleriaComponent } from './add-upd-del-hist-proy-an-adq-papeleria.component';

describe('AddUpdDelHistProyAnAdqPapeleriaComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelHistProyAnAdqPapeleriaComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelHistProyAnAdqPapeleriaComponent).componentInstance).toBeTruthy();
  });
});
