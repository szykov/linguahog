import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn } from 'storybook/test';

import { mountWordCard } from './mount-word-card';
import { WordCardComponent } from './word-card.component';

const args = { word: 'jakker', closed: fn() };

const meta: Meta<WordCardComponent> = { component: WordCardComponent, args };

export default meta;

export const Default: StoryObj<WordCardComponent> = {};

export const Closes: StoryObj<WordCardComponent> = {
    play: async ({ args: { closed }, canvas, userEvent }) => {
        await expect(canvas.getByText('jakker')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Close' }));
        await expect(closed).toHaveBeenCalledOnce();
    }
};

/** On a real page the card must keep its styles to itself. */
export const LeavesPageStylesAlone: StoryObj<WordCardComponent> = {
    play: async ({ canvasElement }) => {
        const host = document.createElement('div');
        const pageStyle = document.createElement('style');

        // A server-rendered Angular site marks its own styles like this.
        pageStyle.setAttribute('ng-app-id', 'ng');
        pageStyle.textContent = '.page { color: red }';
        document.head.append(pageStyle);
        canvasElement.append(host);

        const before = document.head.querySelectorAll('style').length;

        await mountWordCard(host, 'jakker');

        await expect(host.shadowRoot?.querySelectorAll('style').length).toBeGreaterThan(0);
        await expect(document.head.querySelectorAll('style')).toHaveLength(before);

        host.shadowRoot?.querySelector('button')?.click();
        await expect(host.isConnected).toBe(false);
        await expect(pageStyle.isConnected).toBe(true);

        pageStyle.remove();
    }
};
