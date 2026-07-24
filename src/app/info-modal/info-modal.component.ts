
import { Component, Inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

@Component({
    selector: 'app-info-modal',
    templateUrl: './info-modal.component.html',
    styleUrl: './info-modal.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatDialogModule, MatButtonModule]
})
export class InfoModalComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
