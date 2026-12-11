import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TiposResponsabilidadesContractualesService } from './tipos-responsabilidades-contractuales.service';

describe('TiposResponsabilidadesContractualesService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()]
  }));

  it('should be created', () => {
    expect(TestBed.inject(TiposResponsabilidadesContractualesService)).toBeTruthy();
  });
});
