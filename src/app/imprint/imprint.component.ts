import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-imprint',
    templateUrl: './imprint.component.html',
    styleUrl: './imprint.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterModule]
})
export class ImprintComponent {}
