import { Component } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle } from '@angular/material/expansion';
import { MatListItem, MatListItemIcon, MatListItemLine, MatListItemMeta, MatListItemTitle, MatNavList } from '@angular/material/list';

import { LucideChevronRight, LucideGlobe, LucideVolume2 } from '@lucide/angular';

const buttons = [MatButton, MatIconButton, LucideVolume2];
const panels = [MatCard, MatDivider, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle];
const list = [
    MatListItem,
    MatListItemIcon,
    MatListItemLine,
    MatListItemMeta,
    MatListItemTitle,
    MatNavList,
    LucideChevronRight,
    LucideGlobe
];

/** Every Material component the card may use, with the styles of the card. Add each new one here. */
@Component({
    selector: 'lh-all-parts',
    imports: [buttons, panels, list],
    template: `
        <mat-card class="lh-card--window">
            <button matButton="text" type="button">Text</button>
            <button matButton="outlined" type="button">Outlined</button>
            <button matButton="filled" type="button">Filled</button>
            <button matButton="tonal" type="button">Tonal</button>
            <button matButton="elevated" type="button">Elevated</button>
            <button disabled matButton="filled" type="button">Disabled</button>
            <button aria-label="Play" matIconButton type="button"><svg lucideVolume2></svg></button>
            <mat-card>
                <mat-nav-list aria-label="Words">
                    <a [activated]="true" href="#hue" mat-list-item>
                        <span matListItemIcon><svg lucideGlobe></svg></span>
                        <span matListItemTitle>hue</span>
                        <span matListItemLine>Danish noun</span>
                        <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
                    </a>
                </mat-nav-list>
                <mat-divider />
                <mat-expansion-panel expanded>
                    <mat-expansion-panel-header class="lh-expansion-header">
                        <mat-panel-title>All forms</mat-panel-title>
                    </mat-expansion-panel-header>
                    <div class="lh-expansion-content">jakke, jakker</div>
                </mat-expansion-panel>
            </mat-card>
        </mat-card>
    `,
    styleUrl: './word-card.component.scss'
})
export class AllPartsComponent {}
