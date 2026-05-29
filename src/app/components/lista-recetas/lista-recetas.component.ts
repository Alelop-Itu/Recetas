import { Component, inject, input } from '@angular/core';
import { RecetaService } from '../../services/receta';
import { Receta } from '../../models/receta.model';
import { FormRecetaComponent } from '../form-receta/form-receta.component';
import { DetalleRecetaComponent } from '../detalle-receta/detalle-receta.component';

@Component({
  selector: 'app-lista-recetas',
  standalone: true,
  imports: [FormRecetaComponent, DetalleRecetaComponent],
  templateUrl: './lista-recetas.component.html'
})
export class ListaRecetasComponent {
  recetaService = inject(RecetaService);
  soloFavoritos = input<boolean>(false);

  recetaSeleccionada: Receta | null = null;
  recetaEnEdicion: Receta | null = null;

  get recetasFiltradas() {
    return this.soloFavoritos() 
      ? this.recetaService.recetas().filter((r: Receta) => r.favorita)
      : this.recetaService.recetas();
  }
}