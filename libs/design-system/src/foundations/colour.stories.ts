import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import paletteTheme from './palette-theme.scss?inline';
import { TokenListComponent } from './token-list.component';
import { tokensIn } from './tokens';

type Story = StoryObj<TokenListComponent>;

const args = { property: 'background-color' } as const;

const meta: Meta<TokenListComponent> = { title: 'Foundations/Colour', component: TokenListComponent, args };

export default meta;

const roles = tokensIn('role-', '--mat-sys-');
const rolesArgs = { tokens: roles };
const ownArgs = { tokens: tokensIn('own-', '--lh-') };
const primaryArgs = { tokens: tokensIn('primary-', 'primary ') };
const secondaryArgs = { tokens: tokensIn('secondary-', 'secondary ') };
const allNeutral = tokensIn('neutral-', 'neutral ');
const neutral = allNeutral.filter(({ name }) => !name.startsWith('neutral variant'));
const neutralArgs = { tokens: neutral };
const neutralVariantArgs = { tokens: tokensIn('neutral-variant-', 'neutral-variant ') };
const errorArgs = { tokens: tokensIn('error-', 'error ') };

/** Each sample reads its variable. A misspelled one would show nothing, or the colour of Storybook's theme. */
const samplesMatchValues: Story['play'] = async ({ args: { tokens }, canvasElement }) => {
    const samples = canvasElement.querySelectorAll('.token-list__sample');
    const probe = document.createElement('span');

    canvasElement.append(probe);
    await expect(samples).toHaveLength(tokens.length);

    for (const [index, { name, value }] of tokens.entries()) {
        const sample = samples.item(index);

        probe.style.backgroundColor = value;
        await expect(getComputedStyle(sample).backgroundColor, name).toBe(getComputedStyle(probe).backgroundColor);
    }

    probe.remove();
};

export const Roles: Story = { args: rolesArgs, play: samplesMatchValues };

export const OwnColours: Story = { args: ownArgs, play: samplesMatchValues };

export const PrimaryTones: Story = {
    args: primaryArgs,
    play: async () => {
        // Material's violet, which `mat.theme` uses without an error when the palette lacks a step.
        await expect(paletteTheme).not.toContain('#7d00fa');

        // Also fails when a tone is missing further down, and when a new Angular Material adds a role we have not set.
        const pairs = paletteTheme.matchAll(/--mat-sys-([\w-]+): light-dark\(#[\da-f]{3,6}, #[\da-f]{3,6}\)/gu);
        const materialRoles = Array.from(pairs, ([, role]) => `--mat-sys-${role ?? ''}`);
        const ourRoles = roles.map(({ name }) => name);

        await expect(ourRoles.toSorted()).toEqual(materialRoles.toSorted());
    }
};

export const SecondaryTones: Story = { args: secondaryArgs };

export const NeutralTones: Story = { args: neutralArgs };

export const NeutralVariantTones: Story = { args: neutralVariantArgs };

export const ErrorTones: Story = { args: errorArgs };
