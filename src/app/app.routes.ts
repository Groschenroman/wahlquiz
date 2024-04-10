import { Routes } from '@angular/router';
import { CoasterComponent } from './coaster/coaster.component';
import { CoasterGridComponent } from './coaster-grid/coaster-grid.component';

export const routes: Routes = [
  { path: '', component: CoasterGridComponent },
  { path: 'bierdeckel/:coasterId', component: CoasterComponent },
  { path: '', redirectTo: '/', pathMatch: 'full' },
  // Not found always redirects to the main page
  { path: '**', redirectTo: '/', pathMatch: 'full' },
];
