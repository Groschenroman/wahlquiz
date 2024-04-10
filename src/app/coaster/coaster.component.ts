import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ICoaster } from '../coaster.interface';
import { BehaviorSubject } from 'rxjs';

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
  @Output() shareCoaster = new EventEmitter<ShareData>();

  public showBackSide = false;

  // Share data
  title = 'Wahl-Quiz 2024';
  baseUrl = `https://www.wahlquiz.app/frage`;

  public sharingCoaster(): void {
    this.shareCoaster.emit({
      title: this.title,
      text: this.questionNumber.toString(),
      url: `${this.baseUrl}/${this.questionNumber}`,
    });
  }
}
