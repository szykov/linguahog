import { MatButton } from '@angular/material/button';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const meta: Meta<MatButton> = {
    title: 'Material/Button',
    component: MatButton,
    decorators: [moduleMetadata({ imports: [MatButton] })]
};

export default meta;

const filled = { template: '<button matButton="filled" type="button">Look up</button>' };
// The code to copy. The snippet Storybook makes itself leaves the template out.
const source = { code: filled.template };
const docs = { source };
const parameters = { docs };

export const Filled: StoryObj<MatButton> = { render: () => filled, parameters };
