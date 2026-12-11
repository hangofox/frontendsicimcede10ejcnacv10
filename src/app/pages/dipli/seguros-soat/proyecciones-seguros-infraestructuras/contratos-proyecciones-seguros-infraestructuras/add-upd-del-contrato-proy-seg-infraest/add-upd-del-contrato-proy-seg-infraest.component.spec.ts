import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AddUpdDelContratoProySegInfraestComponent } from './add-upd-del-contrato-proy-seg-infraest.component';

describe('AddUpdDelContratoProySegInfraestComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [AddUpdDelContratoProySegInfraestComponent], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    expect(TestBed.createComponent(AddUpdDelContratoProySegInfraestComponent).componentInstance).toBeTruthy();
  });
});
