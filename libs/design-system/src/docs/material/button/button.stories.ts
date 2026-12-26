import { MatButton } from '@angular/material/button';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const template = '<button matButton="filled" type="button">Look up</button>';

const meta: Meta<MatButton> = {
    title: 'Material/Button',
    component: MatButton,
    decorators: [moduleMetadata({ imports: [MatButton] })],
    render: () => {
        const story = { template };

        return story;
    }
};

export default meta;

export const Filled: StoryObj<MatButton> = {};
