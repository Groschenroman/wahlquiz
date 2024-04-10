import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { ICoaster } from '../interfaces/coaster.interface';
import { QuizService } from '../services/quiz.service';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { Subscription, catchError, filter, first, map, of } from 'rxjs';

@Component({
  selector: 'app-coaster',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './coaster.component.html',
  styleUrl: './coaster.component.css',
})
export class CoasterComponent implements OnDestroy, OnInit {
  @Input()
  set questionNumber(coasterId: number) {
    this.coasterId = coasterId;
    this.data = this._quizService.getCoaster(coasterId);
  }

  coasterId!: number;
  data!: ICoaster;

  public showBackSide = false;
  public singleCoaster = false;

  private _subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private readonly _quizService: QuizService
  ) {}

  ngOnInit(): void {
    const routeParamsSubscription = this.route.params
      .pipe(
        first(),
        filter((params: Params) => !!params && !!params['coasterId']),
        map((params: Params) => parseFloat(params['coasterId']))
      )
      .subscribe((coasterId: number) => {
        // If the coaster id is
        // - not a number
        // - less than 1
        // - greater than 10
        // then navigate back to the home page
        if (isNaN(coasterId) || coasterId < 1 || coasterId > 10) {
          this.router.navigate(['/bierdeckel']);
          return;
        }
        this.coasterId = coasterId;
        this.data = this._quizService.getCoaster(this.coasterId);
        this.singleCoaster = true;
      });
    this._subscription.add(routeParamsSubscription);
  }

  ngOnDestroy(): void {
    this._subscription.unsubscribe();
  }

  public shareCoaster(): void {
    this._quizService.shareCoaster(this.coasterId);
  }
}
