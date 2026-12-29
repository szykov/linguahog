import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCard } from '@angular/material/card';

@Component({
    selector: 'lh-word-card',
    imports: [MatCard],
    templateUrl: './word-card.component.html',
    styleUrl: './word-card.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WordCardComponent {
    public readonly word = input.required<string>();
}
