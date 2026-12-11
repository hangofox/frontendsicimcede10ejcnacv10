import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProyPlAnAdqCdoIngComponent } from './add-upd-del-proy-pl-an-adq-cdo-ing.component';

describe('AddUpdDelProyPlAnAdqCdoIngComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProyPlAnAdqCdoIngComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProyPlAnAdqCdoIngComponent).componentInstance).toBeTruthy();
  });
});
