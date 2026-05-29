import { Component, input, output } from '@angular/core';
import { Receta } from '../../models/receta.model';

@Component({
  selector: 'app-form-receta',
  standalone: true,
  imports: [],
  templateUrl: './form-receta.component.html',
  styles: ``,
})
export class FormRecetaComponent {
  recetaAEditar = input<Receta | null>(null);  
  guardado = output<void>();                    
}