import { CommonModule } from '@angular/common';
import {
  Component,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { Subscription, filter, first, map } from 'rxjs';

import { ICoaster } from '../interfaces/coaster.interface';
import { QuizService } from '../services/quiz.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { InfoModalComponent } from '../info-modal/info-modal.component';

@Component({
  selector: 'app-coaster',
  templateUrl: './coaster.component.html',
  styleUrl: './coaster.component.css',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CommonModule, MatDialogModule, RouterLink],
})
export class CoasterComponent implements OnDestroy, OnInit {
  @Input()
  set questionNumber(coasterId: number) {
    this.coasterId = coasterId;
    this.data = this.quizService.getCoaster(coasterId);
  }

  public coasterId!: number;
  public data!: ICoaster;
  public currentDialog: string | null = null;
  public showBackSide = false;
  public singleCoaster = false;

  private _subscription = new Subscription();

  constructor(
    private readonly route: ActivatedRoute,
    private readonly dialog: MatDialog,
    private readonly domSanitizer: DomSanitizer,
    private readonly router: Router,
    private readonly quizService: QuizService,
  ) {}

  ngOnInit(): void {
    const routeParamsSubscription = this.route.params
      .pipe(
        first(),
        filter((params: Params) => !!params && !!params['coasterId']),
        map((params: Params) => parseFloat(params['coasterId'])),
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
        this.data = this.quizService.getCoaster(this.coasterId);
        this.singleCoaster = true;
      });
    this._subscription.add(routeParamsSubscription);
  }

  ngOnDestroy(): void {
    this._subscription.unsubscribe();
  }

  public shareCoaster(): void {
    this.quizService.shareCoaster(this.coasterId);
  }

  sanitize(html: string): SafeHtml {
    return this.domSanitizer.bypassSecurityTrustHtml(html);
  }

  @HostListener('window:dialogOpener', ['$event'])
  public onDialogOpener(event: Event): void {
    event.stopImmediatePropagation();
    event.preventDefault();
    if (this.currentDialog) {
      return;
    }
    const openDialog = this.dialog.open(InfoModalComponent, {
      data: (event as CustomEvent).detail.category,
    });
    this.currentDialog = openDialog.id;

    openDialog.afterClosed().subscribe(() => {
      this.currentDialog = null;
    });
  }
}
