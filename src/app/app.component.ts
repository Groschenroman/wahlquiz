import { CommonModule } from '@angular/common';
import { Component, OnInit, Signal, signal, ChangeDetectionStrategy } from '@angular/core';
import {
  Event,
  NavigationEnd,
  Router,
  RouterModule,
  RouterOutlet,
} from '@angular/router';
import { QuizService } from './services/quiz.service';
import { Observable, filter, map, tap } from 'rxjs';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [CommonModule, RouterOutlet, RouterModule]
})
export class AppComponent implements OnInit {
  public sharingResult: Signal<string>;
  public showImprintLink = signal(true);

  constructor(
    private readonly _router: Router,
    private readonly _quizService: QuizService
  ) {
    this.sharingResult = this._quizService.getSharingResult();
  }

  ngOnInit(): void {
    this._router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        map((event) => event as NavigationEnd)
      )
      .subscribe(({ url }) => {
        this.showImprintLink.set(url !== '/impressum');
      });
  }

  dismissNotification(): void {
    this._quizService.dismissNotification();
  }
}
