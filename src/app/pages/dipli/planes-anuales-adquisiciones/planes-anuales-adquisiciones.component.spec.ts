import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PlanesAnualesAdquisicionesComponent } from './planes-anuales-adquisiciones.component';

describe('PlanesAnualesAdquisicionesComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [PlanesAnualesAdquisicionesComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(PlanesAnualesAdquisicionesComponent).componentInstance).toBeTruthy();
  });
});
