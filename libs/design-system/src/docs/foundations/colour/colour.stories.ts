import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { coloursIn } from '../colours';
import { ownGroups, roleGroups } from './colour-groups';
import './colour.scss';

const meta: Meta = { title: 'Foundations/Colour', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const SCHEMES = ['light', 'dark'];

/** One container per group, with the colours in light and in dark. Code reads each one as `prefix` and its name. */
const board = (tokens: [string, string][], prefix: string, groups: Record<string, string[]>): string => {
    const values = new Map(tokens);

    const tile = (name: string, mode: number): string => {
        // A value is `light-dark(light, dark)`.
        const pair = values.get(name)?.match(/rgba?\([^)]*\)|#\w+/gu);

        return `
            <li class="colour__tile" data-name="${name}" style="--shown: var(${prefix}${name})">
                <b>${name}</b><br />${pair?.[mode] ?? ''}
            </li>`;
    };

    const containers = Object.entries(groups).map(([title, names]) => {
        const modes = SCHEMES.map((scheme, mode) => {
            const tiles = names.map((name) => tile(name, mode));

            return `
                <mat-card class="colour__mode" appearance="outlined" data-scheme="${scheme}">
                    <mat-card-header><mat-card-subtitle>${scheme}</mat-card-subtitle></mat-card-header>
                    <ul class="colour__tiles">${tiles.join('')}</ul>
                </mat-card>`;
        });

        return `
            <mat-card class="colour">
                <mat-card-header><mat-card-title>${title}</mat-card-title></mat-card-header>
                <mat-card-content><div class="colour__modes">${modes.join('')}</div></mat-card-content>
            </mat-card>`;
    });

    return containers.join('');
};

/** Each tile reads its variable. A misspelled one would show nothing, or the colour of Storybook's theme. */
const expectTiles = async (canvas: HTMLElement, tokens: [string, string][]): Promise<void> => {
    for (const scheme of SCHEMES) {
        const tiles = canvas.querySelectorAll(`[data-scheme='${scheme}'] [data-name]`);
        const probe = document.createElement('span');

        canvas.querySelector(`[data-scheme='${scheme}']`)?.append(probe);
        // Fails when a colour is in no group, or in two.
        await expect(tiles).toHaveLength(tokens.length);

        for (const [name, value] of tokens) {
            const tile = canvas.querySelector(`[data-scheme='${scheme}'] [data-name='${name}']`) ?? document.body;

            probe.style.backgroundColor = value;
            await expect(getComputedStyle(tile).backgroundColor, name).toBe(getComputedStyle(probe).backgroundColor);
        }

        probe.remove();
    }
};

const roles = coloursIn('role-');
const rolesStory = { template: board(roles, '--mat-sys-', roleGroups) };

export const Roles: StoryObj = {
    render: () => rolesStory,
    play: async ({ canvasElement }) => {
        await expectTiles(canvasElement, roles);
    }
};

const own = coloursIn('own-');
const ownStory = { template: board(own, '--lh-', ownGroups) };

export const OwnColours: StoryObj = {
    render: () => ownStory,
    play: async ({ canvasElement }) => {
        await expectTiles(canvasElement, own);
    }
};
