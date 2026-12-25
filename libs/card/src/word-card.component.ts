import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'lh-word-card',
    imports: [MatButtonModule, MatCardModule],
    templateUrl: './word-card.component.html',
    styleUrl: './word-card.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WordCardComponent {
    public readonly word = input.required<string>();
    public readonly closed = output();
}
