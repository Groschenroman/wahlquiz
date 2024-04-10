import { CommonModule } from '@angular/common';
import { Component, Input, signal } from '@angular/core';
import { ICoaster } from '../coaster.interface';

@Component({
  selector: 'app-coaster',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coaster.component.html',
  styleUrl: './coaster.component.css',
})
export class CoasterComponent {
  @Input() questionNumber!: number;
  @Input() data!: ICoaster;

  public showBackSide = false;

  // Share data
  title = 'Wahl-Quiz 2024';
  text = `Frage ${this.questionNumber}`;
  url = `https://wahlquiz.app/frage/${this.questionNumber}`;
  result = signal('');

  public async shareCoaster(): Promise<void> {
    if (navigator && navigator.share) {
      try {
        await navigator.share({
          title: this.title,
          text: this.text,
          url: this.url,
        });
        this.result.set('Bierdeckel erfolgreich geteilt! 🍻');
      } catch (err) {
        this.result.set(`Huch! Ein Fehler: ${err}`);
      }
    } else {
      const url = window.location.href + `/frage/${this.questionNumber}`;
      navigator.clipboard.writeText(url);
      alert(
        'Der Link zu diesem Bierdeckel wurde in die Zwischenablage kopiert!'
      );
    }
  }
}
