import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProyPlAnAdqGeneralComponent } from './add-upd-del-proy-pl-an-adq-general.component';

describe('AddUpdDelProyPlAnAdqGeneralComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProyPlAnAdqGeneralComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProyPlAnAdqGeneralComponent).componentInstance).toBeTruthy();
  });
});
