import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { ColourBoardComponent } from './colour-board.component';
import { tokensIn } from './tokens';

type Story = StoryObj<ColourBoardComponent>;

const meta: Meta<ColourBoardComponent> = { title: 'Foundations/Colour', component: ColourBoardComponent };

export default meta;

/** Each tile reads its variable. A misspelled one would show nothing, or the colour of Storybook's theme. */
const tilesMatchValues: Story['play'] = async ({ args: { tokens }, canvasElement }) => {
    for (const scheme of ['light', 'dark']) {
        const board = canvasElement.querySelector(`[data-scheme='${scheme}']`);
        const tiles = board?.querySelectorAll('.colour-board__tile') ?? [];
        const probe = document.createElement('span');

        board?.append(probe);
        await expect(tiles).toHaveLength(tokens.length);

        for (const [index, tile] of Array.from(tiles).entries()) {
            const token = tokens[index];

            probe.style.backgroundColor = token?.value ?? '';
            await expect(getComputedStyle(tile).backgroundColor, token?.name).toBe(getComputedStyle(probe).backgroundColor);
        }

        probe.remove();
    }
};

const rolesArgs = { title: 'roles', prefix: '--mat-sys-', tokens: tokensIn('role-', '') };

export const Roles: Story = { args: rolesArgs, play: tilesMatchValues };

const ownArgs = { title: 'colours of our own', prefix: '--lh-', tokens: tokensIn('own-', '') };

export const OwnColours: Story = { args: ownArgs, play: tilesMatchValues };
