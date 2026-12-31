import { Component, input } from '@angular/core';

import { HedgehogLeavesComponent } from '../hedgehog-leaves/hedgehog-leaves.component';

/** `small` is for the word card, `large` for pages, and `peeking` for the top edge of a message box or dialog. */
type HedgehogPose = 'large' | 'peeking' | 'small';

/** Copied from the design. `small` and `large` have these in common, with lines of another width. */
const sharedShapes = {
    awakeSpines:
        'M-7.9 -13.4L-9.6 -19.0L-4.4 -16.7L-3.1 -22.4L0.5 -18.6L4.6 -23.4L6.0 -18.9L12.2 -22.0L11.2 -17.4L18.5 -18.3L15.1 -14.4L22.3 -13.0L17.3 -10.5L23.1 -7.0L17.2 -6.2L20.7 -1.2L14.9 -2.3L10 0H-6C-4.5-4-5-9-7.9-13.4z',
    awakeFace: 'M-7.2-13.8C-11.5-13-14.5-9.5-21.5-6.4Q-23.2-5-21-3.9C-17-1.8-12-.5-6 0C-3-4-3.5-10-7.2-13.8z',
    awakeEar: 'M-8.8-10.2q2.6-.4 2.8 2.4',
    asleepSpines:
        'M-10.9 -8.8L-13.3 -11.9L-9.4 -11.9L-11.0 -15.8L-6.6 -14.5L-5.7 -17.9L-2.7 -16.3L-0.4 -20.0L1.8 -17.1L5.7 -19.4L6.5 -16.8L11.7 -18.7L10.8 -15.5L15.9 -15.6L14.2 -13.3L20.0 -12.5L16.3 -10.4L20.4 -8.4L17.0 -7.3L20.8 -4.2L16.1 -4.1L17.4 -0.7L13.7 -1.3L11 0H-9z',
    asleepFace:
        'M-9.500-10.500C-14-9.500-17-5.500-22.500-2.600Q-23.800-1.300-21.900-.500C-17 .300-12 .200-7 0C-4.500-3-5-8-9.500-10.500z',
    closedEye: 'M-16.600-4.500q2.300 2.100 4.800.100',
    asleepEar: 'M-10.300-7.400q2.500-.300 2.700 2.300'
};

/** Our hedgehog, awake in light and asleep in dark. `hedgehog.mdx` says when to use which pose. */
@Component({
    selector: 'lh-hedgehog',
    imports: [HedgehogLeavesComponent],
    templateUrl: './hedgehog.component.html',
    styleUrl: './hedgehog.component.scss'
})
export class HedgehogComponent {
    public readonly pose = input.required<HedgehogPose>();

    /** How many leaves he carries, 0 to 10: one for every ten saved words. Only for `large`. */
    public readonly leaves = input(0);

    /** Keeps him awake in dark too, while a message is open. `peeking` is always awake. */
    public readonly awake = input(false);

    protected readonly shapes = sharedShapes;
}
