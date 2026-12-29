import { MatCard, MatCardContent } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const description = `
A box that holds things that belong together.

### The class \`lh-card--window\`

Makes the card look like a window that floats over a page, not like a panel on it: the background of a page, 15 px corners and the high shadow. For a window over our own pages, use a dialog.

- **Put it on the card itself,** and only on an elevated one, which is the default.
- **An elevated card inside it** gets the same look. Use an outlined or filled one there.

### On the word card

Yes. Its window is a card with this class.

### What we change

In \`src/styles/theme/material/components/_card.scss\`, with \`mat.card-overrides\`: the colour, corners and shadow of the window.

### Links

- [Material Design 3: cards](https://m3.material.io/components/cards/overview)
- [Angular Material: card](https://material.angular.dev/components/card/overview)
`;

const imports = [MatCard, MatCardContent];
const component = { component: description };
const docs = { description: component };
const parameters = { docs };

const meta: Meta<MatCard> = {
    title: 'Material/Card',
    component: MatCard,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<MatCard>;

const window = {
    template: `
        <mat-card class="lh-card--window">
            <mat-card-content>stærk</mat-card-content>
        </mat-card>`
};

/** Floats over a page, such as the word card. */
export const Window: Story = { render: () => window };
