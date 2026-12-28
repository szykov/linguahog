import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';

import { LucideX } from '@lucide/angular';

@Component({
    selector: 'lh-word-card',
    imports: [LucideX, MatCard, MatIconButton],
    templateUrl: './word-card.component.html',
    styleUrl: './word-card.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WordCardComponent {
    public readonly word = input.required<string>();
    public readonly closed = output();
}
