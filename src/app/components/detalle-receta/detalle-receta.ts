import { Component, input, output } from '@angular/core';
import { Receta } from '../../models/receta.model';

@Component({
  selector: 'app-detalle-receta',
  standalone: true,
  templateUrl: './detalle-receta.html'
})
export class DetalleRecetaComponent {
  // Declaramos el input requerido y el output de cierre
  receta = input.required<Receta>();
  cerrar = output<void>();
}