import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { CoasterComponent } from './../coaster/coaster.component';
import { ICoaster } from '../interfaces/coaster.interface';
import { QuizService } from '../services/quiz.service';

@Component({
  selector: 'app-coaster-grid',
  templateUrl: './coaster-grid.component.html',
  styleUrl: './coaster-grid.component.css',
  imports: [CoasterComponent, CommonModule],
  standalone: true,
})
export class CoasterGridComponent {
  coasters: ICoaster[];

  constructor(private readonly _quizService: QuizService) {
    this.coasters = this._quizService.getQuiz();
  }
}
