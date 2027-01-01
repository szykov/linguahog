import { Directive, afterNextRender, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';

import { LucideBookmark } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

/** Shows the tooltip as soon as the story shows. */
@Directive({ selector: '[lhOpenAtOnce]' })
class OpenAtOnceDirective {
    public constructor() {
        const tooltip = inject(MatTooltip);

        afterNextRender(() => {
            tooltip.show();
        });
    }
}

const imports = [LucideBookmark, MatIconButton, MatTooltip, OpenAtOnceDirective];

const meta: Meta<MatTooltip> = {
    title: 'Material/Tooltip',
    component: MatTooltip,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatTooltip>;

const tooltip = {
    template: `
        <button matIconButton matTooltip="Save word" aria-label="Save word" type="button">
            <svg lucideBookmark></svg>
        </button>`
};

export const Default: Story = { render: () => tooltip };

const open = {
    template: `
        <button matIconButton lhOpenAtOnce matTooltip="Save word" aria-label="Save word" type="button">
            <svg lucideBookmark></svg>
        </button>`
};

export const Open: Story = { render: () => open };
