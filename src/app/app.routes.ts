import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { CoasterComponent } from './coaster/coaster.component';
import { CoasterGridComponent } from './coaster-grid/coaster-grid.component';
import { ImprintComponent } from './imprint/imprint.component';

const resolvedChildATitle: ResolveFn<string> = (
  data: ActivatedRouteSnapshot,
) => {
  if (data?.params?.['coasterId']) {
    return Promise.resolve(
      `Wahl-Quiz 2026 | Frage ${data.params['coasterId']}`,
    );
  }
  return Promise.resolve(`Wahl-Quiz 2026`);
};

export const routes: Routes = [
  {
    path: 'bierdeckel/:coasterId',
    title: resolvedChildATitle,
    component: CoasterComponent,
  },
  {
    path: 'bierdeckel',
    component: CoasterGridComponent,
    title: resolvedChildATitle,
  },
  {
    path: 'impressum',
    component: ImprintComponent,
    title: 'Wahl-Quiz 2026 | Impressum',
  },
  { path: '', redirectTo: 'bierdeckel', pathMatch: 'full' },
  // Not found always redirects to the main page
  { path: '**', redirectTo: 'bierdeckel', pathMatch: 'full' },
];
