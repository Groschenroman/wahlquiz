import { Routes } from '@angular/router';
import { CoasterComponent } from './coaster/coaster.component';
import { CoasterGridComponent } from './coaster-grid/coaster-grid.component';

export const routes: Routes = [
  { path: 'bierdeckel', component: CoasterGridComponent },
  { path: '', redirectTo: 'bierdeckel', pathMatch: 'full' },
  { path: 'bierdeckel/:id', component: CoasterComponent },
  // Not found always redirects to the main page
  { path: '**', redirectTo: 'bierdeckel', pathMatch: 'full' },
];
