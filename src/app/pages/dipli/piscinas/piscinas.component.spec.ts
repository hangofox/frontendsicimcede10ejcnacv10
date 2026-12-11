import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PiscinasComponent } from './piscinas.component';

describe('PiscinasComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [PiscinasComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(PiscinasComponent).componentInstance).toBeTruthy();
  });
});
