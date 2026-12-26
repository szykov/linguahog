import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { tokensIn } from '../tokens';
import { ColourBoardComponent } from './colour-board.component';
import { ownGroups, roleGroups } from './colour-groups';

type Story = StoryObj<ColourBoardComponent>;

const meta: Meta<ColourBoardComponent> = { title: 'Foundations/Colour', component: ColourBoardComponent };

export default meta;

/** Each tile reads its variable. A misspelled one would show nothing, or the colour of Storybook's theme. */
const tilesMatchValues: Story['play'] = async ({ args: { tokens }, canvasElement }) => {
    for (const scheme of ['light', 'dark']) {
        const tiles = canvasElement.querySelectorAll(`[data-scheme='${scheme}'] [data-name]`);
        const probe = document.createElement('span');

        canvasElement.querySelector(`[data-scheme='${scheme}']`)?.append(probe);
        // Fails when a colour is in no group, or in two.
        await expect(tiles).toHaveLength(tokens.length);

        for (const { name, value } of tokens) {
            const tile = canvasElement.querySelector(`[data-scheme='${scheme}'] [data-name='${name}']`) ?? document.body;

            probe.style.backgroundColor = value;
            await expect(getComputedStyle(tile).backgroundColor, name).toBe(getComputedStyle(probe).backgroundColor);
        }

        probe.remove();
    }
};

const rolesArgs = { prefix: '--mat-sys-', tokens: tokensIn('role-', ''), groups: roleGroups };

export const Roles: Story = { args: rolesArgs, play: tilesMatchValues };

const ownArgs = { prefix: '--lh-', tokens: tokensIn('own-', ''), groups: ownGroups };

export const OwnColours: Story = { args: ownArgs, play: tilesMatchValues };
