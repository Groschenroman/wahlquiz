import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ICoaster } from '../coaster.interface';

@Component({
  selector: 'app-coaster',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coaster.component.html',
  styleUrl: './coaster.component.css'
})
export class CoasterComponent {
  @Input() questionNumber!: number;
  @Input() data!: ICoaster;

  public showBackSide = false;

  public copyUrl(questionNumber: number): void {
    const url = window.location.href + `/frage/${questionNumber}`;
    navigator.clipboard.writeText(url);
    alert('Der Link zu diesem Bierdeckel wurde in die Zwischenablage kopiert!');
  }
}
