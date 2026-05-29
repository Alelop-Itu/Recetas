import { Injectable, signal } from '@angular/core';
import { Receta } from '../models/receta.model';

@Injectable({
  providedIn: 'root'
})
export class RecetaService {
  // Inicializamos el Signal con dos recetas de prueba
  private listaRecetas = signal<Receta[]>([
    {
      id: 1,
      titulo: 'Locro de Papa',
      ingredientes: 'Papas, Queso, Leche, Aguacate, Achiote',
      pasos: 'Pelar y picar las papas. Cocinar con achiote hasta que se deshagan. Añadir leche y queso.',
      favorita: true
    },
    {
      id: 2,
      titulo: 'Seco de Pollo',
      ingredientes: 'Pollo, Arroz, Cerveza o chicha, Naranjilla, Cilantro',
      pasos: 'Hacer un refrito, licuar la naranjilla con la cerveza, añadir el pollo y dejar reducir.',
      favorita: false
    }
  ]);

  // Exponemos el signal como lectura para los componentes
  recetas = this.listaRecetas.asReadonly();

  agregarReceta(nuevaReceta: Omit<Receta, 'id' | 'favorita'>) {
    const receta: Receta = {
      ...nuevaReceta,
      id: Date.now(), // ID único basado en tiempo
      favorita: false
    };
    this.listaRecetas.update(recetas => [...recetas, receta]);
  }

  editarReceta(recetaActualizada: Receta) {
    this.listaRecetas.update(recetas =>
      recetas.map(r => (r.id === recetaActualizada.id ? recetaActualizada : r))
    );
  }

  eliminarReceta(id: number) {
    this.listaRecetas.update(recetas => recetas.filter(r => r.id !== id));
  }

  cambiarFavorito(id: number) {
    this.listaRecetas.update(recetas =>
      recetas.map(r => (r.id === id ? { ...r, favorita: !r.favorita } : r))
    );
  }
}