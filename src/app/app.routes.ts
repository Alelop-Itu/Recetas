import { Routes } from '@angular/router';
import { ListaRecetasComponent } from './components/lista-recetas/lista-recetas.component';
import { FormRecetaComponent } from './components/form-receta/form-receta.component';

export const routes: Routes = [
  { path: '', component: ListaRecetasComponent },
  { path: 'agregar', component: FormRecetaComponent },
  { path: 'favoritos', component: ListaRecetasComponent, data: { soloFavoritos: true } },
  { path: '**', redirectTo: '' }
];