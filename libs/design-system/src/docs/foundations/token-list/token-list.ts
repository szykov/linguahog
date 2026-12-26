import { tokensIn } from '../tokens';
import './token-list.scss';

/** A card for each Sass variable, with a sample that has the value as `property`. The story imports `MatCardModule`. */
export const tokenList = (group: string, property: string): string => {
    const cards = tokensIn(group, `$${group}`).map(([name, value]) => {
        return `
            <mat-card appearance="outlined">
                <mat-card-header>
                    <mat-card-title>${name}</mat-card-title>
                    <mat-card-subtitle>${value}</mat-card-subtitle>
                </mat-card-header>
                <mat-card-content>
                    <div class="token-list__sample" data-property="${property}" style="${property}: ${value}"></div>
                </mat-card-content>
            </mat-card>`;
    });

    return `<div class="token-list">${cards.join('')}</div>`;
};
