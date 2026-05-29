import { Component, input, output, effect } from '@angular/core';
import { Receta } from '../../models/receta.model';
import { RecetaService } from '../../services/receta';

@Component({
  selector: 'app-form-receta',
  standalone: true,
  imports: [],
  templateUrl: './form-receta.component.html',
})
export class FormRecetaComponent {
  recetaAEditar = input<Receta | null>(null);
  guardado = output<void>();

  titulo = '';
  ingredientes = '';
  pasos = '';

  constructor(private recetaService: RecetaService) {
    effect(() => {
      const r = this.recetaAEditar();
      this.titulo = r?.titulo ?? '';
      this.ingredientes = r?.ingredientes ?? '';
      this.pasos = r?.pasos ?? '';
    });
  }

  guardarReceta(titulo: string, ingredientes: string, pasos: string) {
    if (!titulo.trim()) return;
    const r = this.recetaAEditar();
    if (r) {
      this.recetaService.editarReceta({ ...r, titulo, ingredientes, pasos });
    } else {
      this.recetaService.agregarReceta({ titulo, ingredientes, pasos });
    }
    this.guardado.emit();
  }
}