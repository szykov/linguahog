import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { LogoComponent } from './logo.component';

const imports = [LogoComponent];

const meta: Meta<LogoComponent> = {
    title: 'Components/Logo',
    component: LogoComponent,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<LogoComponent>;

const expectHeight = (height: number): NonNullable<Story['play']> => {
    return async ({ canvas }) => {
        await expect(canvas.getByRole('img', { name: 'LinguaHog' }).getBoundingClientRect().height).toBe(height);
    };
};

const large = { template: `<lh-logo size="large" />` };

export const Large: Story = { render: () => large, play: expectHeight(34) };

const small = { template: `<lh-logo size="small" />` };

export const Small: Story = { render: () => small, play: expectHeight(20) };
