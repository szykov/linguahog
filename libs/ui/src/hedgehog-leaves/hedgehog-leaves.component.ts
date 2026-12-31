import { Component, computed, input } from '@angular/core';

type Leaf = {
    readonly tone: 'dark' | 'middle' | 'pale';
    readonly place: string;
};

/** The full load, in the order the leaves are added. */
const FULL_LOAD: Leaf[] = [
    { tone: 'middle', place: 'translate(6.5 -16.5) rotate(72) scale(.74)' },
    { tone: 'pale', place: 'translate(12.5 -11.5) rotate(112) scale(.74)' },
    { tone: 'dark', place: 'translate(0.5 -12.5) rotate(48) scale(.74)' },
    { tone: 'pale', place: 'translate(6.8 -8.5) rotate(84) scale(.74)' },
    { tone: 'dark', place: 'translate(14.5 -5.8) rotate(128) scale(.74)' },
    { tone: 'pale', place: 'translate(3.5 -20.8) rotate(98) scale(.74)' },
    { tone: 'dark', place: 'translate(11.8 -18.6) rotate(64) scale(.74)' },
    { tone: 'middle', place: 'translate(16.4 -13) rotate(122) scale(.74)' },
    { tone: 'middle', place: 'translate(8 -24.2) rotate(74) scale(.74)' },
    { tone: 'pale', place: 'translate(14.4 -23.4) rotate(112) scale(.74)' }
];

/** He can't carry fewer than none or more than the full load. */
export const toPossibleCount = (count: number): number => Math.min(Math.max(count, 0), FULL_LOAD.length);

// Where his back is in `hedgehog-large-awake.component.svg` and `hedgehog-large-asleep.component.svg`.
const AWAKE_BACK = 'translate(134 157) scale(4)';
const ASLEEP_BACK = 'translate(134 160.5) scale(4) translate(1 1.3) scale(.86)';

/** The leaves on the back of the large hedgehog, to lay over his drawing. Only `lh-hedgehog` uses this. */
@Component({
    selector: 'lh-hedgehog-leaves',
    templateUrl: './hedgehog-leaves.component.html',
    styleUrl: './hedgehog-leaves.component.scss'
})
export class HedgehogLeavesComponent {
    public readonly count = input.required({ transform: toPossibleCount });

    /** His back is lower when he sleeps. */
    public readonly asleep = input(false);

    protected readonly leaves = computed(() => FULL_LOAD.slice(0, this.count()));

    protected readonly back = computed(() => (this.asleep() ? ASLEEP_BACK : AWAKE_BACK));
}
