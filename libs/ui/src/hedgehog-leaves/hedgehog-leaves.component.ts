import { Component, computed, input } from '@angular/core';

type Leaf = {
    readonly tone: 'dark' | 'middle' | 'pale';
    readonly place: string;
};

/** The full load, in the order the leaves are added. */
const fullLoad: Leaf[] = [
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

/** The leaves on the hedgehog's back. Only `lh-hedgehog` uses this: he has them awake and asleep. */
@Component({
    selector: 'g[lhHedgehogLeaves]',
    templateUrl: './hedgehog-leaves.component.html',
    styleUrl: './hedgehog-leaves.component.scss'
})
export class HedgehogLeavesComponent {
    public readonly count = input.required<number>();

    protected readonly leaves = computed(() => fullLoad.slice(0, this.count()));
}
