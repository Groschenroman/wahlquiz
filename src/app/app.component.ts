import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { CoasterComponent } from './coaster/coaster.component';
import { ICoaster } from './coaster.interface';

import quiz from './../assets/quiz.json';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CoasterComponent, CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  coasters: ICoaster[] = quiz as ICoaster[];
}
