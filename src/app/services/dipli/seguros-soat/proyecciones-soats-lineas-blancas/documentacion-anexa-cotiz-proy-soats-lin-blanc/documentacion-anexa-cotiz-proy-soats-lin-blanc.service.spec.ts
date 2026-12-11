import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DocumentacionAnexaCotizProySoatsLinBlancService } from './documentacion-anexa-cotiz-proy-soats-lin-blanc.service';

describe('DocumentacionAnexaCotizProySoatsLinBlancService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(DocumentacionAnexaCotizProySoatsLinBlancService)).toBeTruthy();
  });
});
