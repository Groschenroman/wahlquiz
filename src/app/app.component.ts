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
      answerText: 'Bisher liegt das Renteneintrittsalter in Deutschland bei 67. Die AfD will als einzige Partei, dass man 45 volle Jahre arbeitet. Für alle, die ein Studium oder eine Ausbildung absolviert haben, die mal arbeitslos oder in Elternzeit waren, heißt das: Die Rente beginnt im Durchschnitt erst ab 70.',
      sourceLinks: ['dgb.de/themen/++co++f8cf4d0e-25d2-11e7-a32a-525400e5a74a'],
    },
  ];
}
