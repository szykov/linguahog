import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { MessageBoxHeadingComponent } from './message-box-heading.component';
import { MessageBoxComponent } from './message-box.component';

@Component({
    selector: 'lh-message-box-demo',
    imports: [MatButton, MessageBoxComponent, MessageBoxHeadingComponent],
    template: `
        <button matButton="outlined" type="button" (click)="isShown.set(true)">Save</button>
        @if (isShown()) {
            <lh-message-box>
                <h3 lhMessageBoxHeading>100 words? Impressive!</h3>
                That’s as many as I can carry. Remove one to make room for this word.
                <button matButton="outlined" type="button">Open saved words</button>
                <button matButton type="button">Not now</button>
            </lh-message-box>
        }
    `
})
class MessageBoxDemoComponent {
    protected readonly isShown = signal(false);
}

const imports = [MatButton, MessageBoxComponent, MessageBoxDemoComponent, MessageBoxHeadingComponent];

const meta: Meta<MessageBoxComponent> = {
    title: 'Components/Message box',
    component: MessageBoxComponent,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MessageBoxComponent>;

const error = {
    template: `
        <lh-message-box>
            <h2 lhMessageBoxHeading>I couldn’t fetch this word</h2>
            I lost the trail. Check your connection and try again.
            <button matButton="outlined" type="button">Try again</button>
        </lh-message-box>`
};

export const Error: Story = { render: () => error };

const invitation = {
    template: `
        <lh-message-box>
            <h2 lhMessageBoxHeading>Want to keep this one?</h2>
            I’ll carry it for you! Sign in, and I can hold up to 100 words.
            <button matButton="outlined" type="button">Sign in</button>
            <button matButton type="button">Not now</button>
        </lh-message-box>`
};

export const Invitation: Story = { render: () => invitation };

const withoutActions = {
    template: `<lh-message-box>10 translations done, so I’m off for a nap. Come back tomorrow for more.</lh-message-box>`
};

export const WithoutActions: Story = { render: () => withoutActions };

const demo = { template: `<lh-message-box-demo />` };

/** The box appears as a `status`, and people stay where they are. */
export const LeavesFocusAlone: Story = {
    render: () => demo,
    play: async ({ canvas, userEvent }) => {
        const save = canvas.getByRole('button', { name: 'Save' });

        await userEvent.click(save);
        await expect(await canvas.findByRole('status')).toHaveTextContent('100 words? Impressive!');
        await expect(canvas.getByRole('heading', { level: 3 })).toBeVisible();
        await expect(save).toHaveFocus();
    }
};
