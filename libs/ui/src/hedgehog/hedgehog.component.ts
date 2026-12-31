import { Component, input } from '@angular/core';

import { HedgehogLargeAsleepComponent } from '../hedgehog-large-asleep/hedgehog-large-asleep.component';
import { HedgehogLargeAwakeComponent } from '../hedgehog-large-awake/hedgehog-large-awake.component';
import { HedgehogLeavesComponent, toPossibleCount } from '../hedgehog-leaves/hedgehog-leaves.component';
import { HedgehogPeekingComponent } from '../hedgehog-peeking/hedgehog-peeking.component';
import { HedgehogSmallAsleepComponent } from '../hedgehog-small-asleep/hedgehog-small-asleep.component';
import { HedgehogSmallAwakeComponent } from '../hedgehog-small-awake/hedgehog-small-awake.component';

/** `small` is for the word card, `large` for pages, and `peeking` for the top edge of a message box or dialog. */
type HedgehogPose = 'large' | 'peeking' | 'small';

/** Our hedgehog, awake in light and asleep in dark. `hedgehog.mdx` says when to use which pose. */
@Component({
    selector: 'lh-hedgehog',
    imports: [
        HedgehogLargeAsleepComponent,
        HedgehogLargeAwakeComponent,
        HedgehogLeavesComponent,
        HedgehogPeekingComponent,
        HedgehogSmallAsleepComponent,
        HedgehogSmallAwakeComponent
    ],
    templateUrl: './hedgehog.component.html',
    styleUrl: './hedgehog.component.scss'
})
export class HedgehogComponent {
    public readonly pose = input.required<HedgehogPose>();

    /** How many leaves he carries, 0 to 10: one for every ten saved words. Below 0 he carries none, above 10 ten. Only for `large`. */
    public readonly leaves = input(0, { transform: toPossibleCount });

    /** Keeps him awake in dark too, while a message is open. `peeking` is always awake. */
    public readonly awake = input(false);
}
