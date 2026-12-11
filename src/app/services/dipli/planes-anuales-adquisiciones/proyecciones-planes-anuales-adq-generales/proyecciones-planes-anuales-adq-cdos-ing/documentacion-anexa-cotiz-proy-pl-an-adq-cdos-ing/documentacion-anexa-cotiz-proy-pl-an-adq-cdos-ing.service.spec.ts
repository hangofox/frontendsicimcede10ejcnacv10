import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DocumentacionAnexaCotizProyPlAnAdqCdosIngService } from './documentacion-anexa-cotiz-proy-pl-an-adq-cdos-ing.service';

describe('DocumentacionAnexaCotizProyPlAnAdqCdosIngService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(DocumentacionAnexaCotizProyPlAnAdqCdosIngService)).toBeTruthy();
  });
});
