import { CommonModule } from '@angular/common';
import { Component, Signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { QuizService } from './services/quiz.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [CommonModule, RouterOutlet, RouterModule],
  standalone: true,
})
export class AppComponent {
  public sharingResult: Signal<string>;

  constructor(private readonly _quizService: QuizService) {
    this.sharingResult = this._quizService.getSharingResult();
  }

  dismissNotification(): void {
    this._quizService.dismissNotification();
  }
}
