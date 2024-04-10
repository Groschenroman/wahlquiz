import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, signal } from '@angular/core';

import { CoasterComponent } from './../coaster/coaster.component';
import { ICoaster } from './../coaster.interface';

import quiz from './../../assets/quiz.json';

@Component({
  selector: 'app-coaster-grid',
  standalone: true,
  imports: [CoasterComponent, CommonModule],
  templateUrl: './coaster-grid.component.html',
  styleUrl: './coaster-grid.component.css',
})
export class CoasterGridComponent implements OnInit {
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
      } catch (err) {
        console.error(`Huch! Ein Fehler: ${err}`);
      }
    } else {
      await navigator.clipboard.writeText(data.url);
      this.result.set(
        `Der Link zum Bierdeckel Nr. ${data.text} wurde in die Zwischenablage kopiert!`
      );
    }
  }

  dismissNotification(): void {
    this.result.set('');
  }
}
