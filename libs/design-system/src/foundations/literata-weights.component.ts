import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Compares three weights of Literata. For the Typography page only. */
@Component({
    selector: 'lh-literata-weights',
    templateUrl: './literata-weights.component.html',
    styleUrl: './literata-weights.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LiterataWeightsComponent {}
