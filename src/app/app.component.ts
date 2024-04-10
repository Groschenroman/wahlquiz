import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, signal } from '@angular/core';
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
export class AppComponent implements OnInit {
  coasters: ICoaster[] = quiz as ICoaster[];
  result = signal('');

  constructor(@Inject(DOCUMENT) private readonly _document: Document) {}

  ngOnInit(): void {
    // Listen to Escape key to dismiss notification
    this._document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        this.dismissNotification();
      }
    });
  }

  public async onShareCoaster(data: ShareData): Promise<void> {
    if (!data || !data.url) {
      console.error('No data to share:', data);
      return;
    }

    if (navigator && navigator.share) {
      try {
        await navigator.share({
          title: data.title,
          text: `Frage ${data.text}`,
          url: data.url,
        });
        this.result.set('Bierdeckel erfolgreich geteilt! 🍻');
      } catch (err) {
        this.result.set(`Huch! Ein Fehler: ${err}`);
      }
    } else {
      navigator.clipboard.writeText(data.url);
      // console.log('Link copied to clipboard:', data.url);
      this.result.set(
        `Der Link zum Bierdeckel Nr. ${data.text} wurde in die Zwischenablage kopiert!`
      );
    }
  }

  dismissNotification(): void {
    this.result.set('');
  }
}
