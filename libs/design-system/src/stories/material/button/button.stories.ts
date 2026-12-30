import { MatButton } from '@angular/material/button';

import { LucideChevronRight, LucidePlus } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatButton, LucideChevronRight, LucidePlus];

const meta: Meta<MatButton> = {
    title: 'Material/Button',
    component: MatButton,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatButton>;

const outlined = {
    template: `<button matButton="outlined" type="button">Look up</button>`
};

export const Outlined: Story = { render: () => outlined };

const filled = {
    template: `<button matButton="filled" type="button">Continue</button>`
};

export const Filled: Story = { render: () => filled };

const text = {
    template: `<button matButton type="button">Not now</button>`
};

export const Text: Story = { render: () => text };

const tonal = {
    template: `<button matButton="tonal" type="button">Add a word</button>`
};

export const Tonal: Story = { render: () => tonal };

const elevated = {
    template: `<button matButton="elevated" type="button">Look up</button>`
};

export const Elevated: Story = { render: () => elevated };

const danger = {
    template: `<button matButton="filled" class="lh-button--danger" type="button">Delete</button>`
};

export const Danger: Story = { render: () => danger };

const dangerText = {
    template: `<button matButton class="lh-button--danger" type="button">Delete account</button>`
};

export const DangerText: Story = { render: () => dangerText };

const disabled = {
    template: `
        <div style="display: flex; flex-wrap: wrap; gap: 16px">
            <button matButton="outlined" type="button" disabled>Look up</button>
            <button matButton="filled" type="button" disabled>Continue</button>
            <button matButton type="button" disabled>Not now</button>
            <button matButton="tonal" type="button" disabled>Add a word</button>
            <button matButton="elevated" type="button" disabled>Look up</button>
            <button matButton="filled" class="lh-button--danger" type="button" disabled>Delete</button>
            <button matButton class="lh-button--danger" type="button" disabled>Delete account</button>
        </div>`
};

export const Disabled: Story = { render: () => disabled };

const withIcon = {
    template: `
        <div style="display: flex; flex-wrap: wrap; gap: 16px">
            <button matButton="outlined" type="button"><svg lucidePlus matButtonIcon size="20"></svg>Add a language</button>
            <button matButton="filled" type="button">
                Continue<svg lucideChevronRight matButtonIcon iconPositionEnd size="20"></svg>
            </button>
            <button matButton type="button"><svg lucidePlus matButtonIcon size="20"></svg>Add a word</button>
        </div>`
};

export const WithIcon: Story = { render: () => withIcon };
