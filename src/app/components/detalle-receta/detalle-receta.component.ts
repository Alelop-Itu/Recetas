import { Component, input, output } from '@angular/core';
import { Receta } from '../../models/receta.model';

@Component({
  selector: 'app-detalle-receta',
  standalone: true,
  templateUrl: './detalle-receta.component.html'
})
export class DetalleRecetaComponent {
  receta = input.required<Receta>();
  cerrar = output<void>();
}