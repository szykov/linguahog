import { MatIconButton } from '@angular/material/button';

import { LucideBookmark, LucideVolume2 } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatIconButton, LucideBookmark, LucideVolume2];

const meta: Meta<MatIconButton> = {
    title: 'Material/Icon button',
    component: MatIconButton,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatIconButton>;

const iconButton = {
    template: `<button matIconButton type="button" aria-label="Play stærk"><svg lucideVolume2></svg></button>`
};

export const Default: Story = { render: () => iconButton };

const saved = {
    template: `<button matIconButton type="button" aria-label="Remove from saved words"><svg lucideBookmark fill="currentColor"></svg></button>`
};

export const Saved: Story = { render: () => saved };

const disabled = {
    template: `<button matIconButton type="button" aria-label="Play stærk" disabled><svg lucideVolume2></svg></button>`
};

export const Disabled: Story = { render: () => disabled };

const onWordCard = {
    template: `
        <div style="display: flex; gap: 12px">
            <button matIconButton type="button" aria-label="Play stærk"><svg lucideVolume2></svg></button>
            <button matIconButton type="button" aria-label="Save stærk"><svg lucideBookmark></svg></button>
        </div>`
};
const plainTheme = { theme: 'plain' };

/** Always the plain theme, so it doesn't follow the toolbar. */
export const OnWordCard: Story = { globals: plainTheme, render: () => onWordCard };
