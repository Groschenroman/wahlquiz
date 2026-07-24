import { Inject, Injectable, Signal, signal } from '@angular/core';

import quiz from './../../assets/quiz.json';
import { ICoaster } from '../interfaces/coaster.interface';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
  // Share data
  title = 'Wahl-Quiz 2026';
  baseUrl = `https://wahlquiz.app/bierdeckel`;

  private sharingResult = signal('');

  constructor(@Inject(DOCUMENT) private readonly _document: Document) {}

  ngOnInit(): void {
    // Listen to Escape key to dismiss notification
    this._document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        this.dismissNotification();
      }
    });
  }

  public getQuiz(): ICoaster[] {
    return quiz;
  }

  public getCoaster(id: number): ICoaster {
    return quiz[id - 1];
  }

  public getSharingResult(): Signal<string> {
    return this.sharingResult.asReadonly();
  }

  public async shareCoaster(coasterId: number): Promise<void> {
    const shareData = {
      title: `${this.title} | Frage ${coasterId.toString()}`,
      text: `Das Kneipenquiz zum Super-Wahljahr 2026. 10 Fragen rund um Wirtschaft und Soziales zu den Europa- und Kommunalwahlen sowie den Landtagswahlen in Brandenburg, Thüringen und Sachsen.`,
      url: `${this.baseUrl}/${coasterId}`,
    };

    if (navigator && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error(`Huch! Ein Fehler: ${err}`);
      }
    } else {
      await navigator.clipboard.writeText(shareData.url);
      this.sharingResult.set(
        `Der Link zum Bierdeckel Nr. ${coasterId} wurde in die Zwischenablage kopiert!`,
      );
    }
  }

  dismissNotification(): void {
    this.sharingResult.set('');
  }
}
