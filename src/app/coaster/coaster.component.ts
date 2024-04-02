import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-coaster',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coaster.component.html',
  styleUrl: './coaster.component.css'
})
export class CoasterComponent {
  @Input() questionNumber!: number;
  @Input() category!: string;
  @Input() question!: string;
  @Input() answers!: string[];
}
