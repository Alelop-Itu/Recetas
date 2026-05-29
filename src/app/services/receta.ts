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
    },
    {
      id: 3,
      titulo: 'Ceviche de Camarón',
      ingredientes: 'Camarones, Limón, Tomate, Cebolla morada, Cilantro, Ají',
      pasos: 'Cocer los camarones. Marinar con limón 20 min. Mezclar con tomate, cebolla y cilantro picado.',
      favorita: true
    },
    {
      id: 4,
      titulo: 'Llapingachos',
      ingredientes: 'Papa, Queso, Manteca de cerdo, Cebolla, Achiote, Huevo',
      pasos: 'Hacer puré de papa con queso. Formar tortillas. Freír en manteca con achiote hasta dorar.',
      favorita: false
    },
    {
      id: 5,
      titulo: 'Fanesca',
      ingredientes: 'Bacalao, 12 granos (fréjol, choclo, arveja...), Leche, Maní, Queso',
      pasos: 'Remojar el bacalao. Cocinar cada grano por separado. Preparar la salsa de maní con leche.',
      favorita: false
    },
    {
      id: 6,
      titulo: 'Colada Morada',
      ingredientes: 'Maíz negro, Mora, Naranjilla, Piña, Canela, Clavo de olor, Ishpingo',
      pasos: 'Colar el maíz negro cocido. Añadir frutas licuadas y especias. Cocinar hasta espesar.',
      favorita: true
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