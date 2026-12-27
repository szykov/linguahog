import { MatButton } from '@angular/material/button';

import { LucideChevronRight, LucidePlus } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const description = `
Something people do on this page. To go to another page, use a link, \`lh-link\`.

### Which kind

- **Outlined** is the standard button.
- **Filled** is for the one step that finishes a page, such as "Continue". At most one in view, and never on the word card.
- **Text** buttons stand beside an outlined one: "Not now", "Keep it".
- **Elevated** is only for "Look up", because it floats over other people's pages.
- **Danger** is only for things people can't undo. It is a filled button with our class \`lh-button--danger\`.
- **Tonal** isn't used. It has a story because the design draws it. Use outlined.

### On the word card

Yes, but never a filled one. Height, corners and padding are the same as on pages. The text is in px there, and in rem on pages.

### The class \`lh-button--danger\`

- **Put it on the button itself.** On a container, it turns every filled button inside red.
- **In a dialog, menu or other overlay,** a class on the parent of its trigger doesn't reach the buttons. Put it on the button in there.

### Icons

Add \`matButtonIcon\` and \`size="20"\` to the icon, and \`iconPositionEnd\` to put it after the text.

### What we change

In \`src/styles/theme/material/components/_button.scss\`, with \`mat.button-overrides\`. For each kind:

- the height, corners, padding and disabled text
- the wash and disabled fill of buttons with a fill
- the border of outlined, the fill and shadow of elevated, and the fill and text of danger

### Links

- [Material Design 3: buttons](https://m3.material.io/components/buttons/overview)
- [Angular Material: button](https://material.angular.dev/components/button/overview)
`;

const imports = [MatButton, LucideChevronRight, LucidePlus];
const component = { component: description };
const docs = { description: component };
const parameters = { docs };

const meta: Meta<MatButton> = {
    title: 'Material/Button',
    component: MatButton,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports })],
    parameters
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

const disabled = {
    template: `
        <div style="display: flex; flex-wrap: wrap; gap: 16px">
            <button matButton="outlined" type="button" disabled>Look up</button>
            <button matButton="filled" type="button" disabled>Continue</button>
            <button matButton type="button" disabled>Not now</button>
            <button matButton="tonal" type="button" disabled>Add a word</button>
            <button matButton="elevated" type="button" disabled>Look up</button>
            <button matButton="filled" class="lh-button--danger" type="button" disabled>Delete</button>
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
