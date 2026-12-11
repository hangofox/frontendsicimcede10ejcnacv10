import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProyeccionesAnualesFuncionamientoComponent } from './proyecciones-anuales-funcionamiento.component';

describe('ProyeccionesAnualesFuncionamientoComponent', () => {
  it('should be created', async () => {
    await TestBed.configureTestingModule({ imports: [ProyeccionesAnualesFuncionamientoComponent], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(ProyeccionesAnualesFuncionamientoComponent).componentInstance).toBeTruthy();
  });
});
