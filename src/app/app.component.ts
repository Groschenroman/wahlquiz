import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CoasterComponent } from './coaster/coaster.component';
import { ICoaster } from './coaster.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CoasterComponent, CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  coasters: ICoaster[] = [
    {
      category: 'Rente',
      question:
        'Wenn man 45 Jahre lang arbeiten muss, um die volle Rente zu erhalten – wie alt ist man dann im Schnitt, wenn die Rente beginnt?',
      answers: ['70', '65', '67', '68'],
      correctAnswer: 'C',
    },
  ];
}
