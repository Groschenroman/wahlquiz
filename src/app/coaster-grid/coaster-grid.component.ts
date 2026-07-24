
import { Component, ChangeDetectionStrategy } from '@angular/core';

import { CoasterComponent } from './../coaster/coaster.component';
import { ICoaster } from '../interfaces/coaster.interface';
import { QuizService } from '../services/quiz.service';

@Component({
    selector: 'app-coaster-grid',
    templateUrl: './coaster-grid.component.html',
    styleUrl: './coaster-grid.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [CoasterComponent]
})
export class CoasterGridComponent {
  coasters: ICoaster[];

  constructor(private readonly _quizService: QuizService) {
    this.coasters = this._quizService.getQuiz();
  }
}
