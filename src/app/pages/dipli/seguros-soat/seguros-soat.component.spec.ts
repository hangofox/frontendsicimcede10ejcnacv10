import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SegurosSoatComponent } from './seguros-soat.component';

describe('SegurosSoatComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [SegurosSoatComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(SegurosSoatComponent).componentInstance).toBeTruthy();
  });
});
