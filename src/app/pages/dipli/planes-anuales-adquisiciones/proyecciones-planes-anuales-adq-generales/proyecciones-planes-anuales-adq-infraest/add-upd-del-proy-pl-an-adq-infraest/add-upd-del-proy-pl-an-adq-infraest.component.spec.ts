import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelProyPlAnAdqInfraestComponent } from './add-upd-del-proy-pl-an-adq-infraest.component';

describe('AddUpdDelProyPlAnAdqInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelProyPlAnAdqInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelProyPlAnAdqInfraestComponent).componentInstance).toBeTruthy();
  });
});
