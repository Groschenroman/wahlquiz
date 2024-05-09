import { Component } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-info-modal',
  templateUrl: './info-modal.component.html',
  styleUrl: './info-modal.component.css',
  imports: [MatDialogModule, MatButtonModule],
  standalone: true,
})
export class InfoModalComponent {}
