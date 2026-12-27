import { MatIconButton } from '@angular/material/button';

import { LucideBookmark, LucideVolume2, LucideX } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const description = `
A round button with one icon and no text: Play, Save, Close.

### When to use it

- **Use it** where the icon is well known and space is short. Otherwise use a button with text.
- **Always give it an \`aria-label\`** that says what it does, such as "Play stærk".
- **On pages it also needs a tooltip.** The word card can't show tooltips, so there it has only the \`aria-label\`.
- **A saved word** has a filled icon: add \`fill="currentColor"\`.
- **Put icon buttons in a flex row.** In a line of text, a smaller icon moves the button a little.

### On the word card

Yes, and smaller. The theme decides the size, so Lucide's \`size\` does nothing here:

| | Button | Icon | Icon in a circle |
| --- | --- | --- | --- |
| Pages | 40 px | 24 px | 20 px |
| Word card | 32 px | 20 px | 16 px |

### The class \`lh-icon-button--circle\`

A grey circle with a smaller icon in the colour of text. It works with any icon, but in our design only Close has it.

- **Put it on the button itself.** On a container, it changes the container and every icon button inside.
- **In a dialog, menu or other overlay,** a class on the parent of its trigger doesn't reach the buttons. Put it on the button in there.

### What we change

In \`src/styles/theme/material/components/_icon-button.scss\`, with \`mat.icon-button-overrides\`: \`state-layer-size\`, which is the size of the button, \`icon-size\`, \`touch-target-display\`, and the colours of the icon, the wash and a disabled icon. Material has no token for the circle, so the class sets its \`background-color\`.

### Links

- [Material Design 3: icon buttons](https://m3.material.io/components/icon-buttons/overview)
- [Angular Material: button](https://material.angular.dev/components/button/overview)
`;

const imports = [MatIconButton, LucideBookmark, LucideVolume2, LucideX];
const component = { component: description };
const docs = { description: component };
const parameters = { docs };

const meta: Meta<MatIconButton> = {
    title: 'Material/Icon button',
    component: MatIconButton,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<MatIconButton>;

const show = (code: string): Story => {
    const source = { code };
    const storyDocs = { source };
    const storyParameters = { docs: storyDocs };
    const content = { template: code };
    const story: Story = { parameters: storyParameters, render: () => content };

    return story;
};

export const Default: Story = show(`<button matIconButton type="button" aria-label="Play stærk"><svg lucideVolume2></svg></button>`);

/** The filled icon of a saved word. */
export const Saved: Story = show(
    `<button matIconButton type="button" aria-label="Remove from saved words"><svg lucideBookmark fill="currentColor"></svg></button>`
);

export const Close: Story = show(
    `<button matIconButton class="lh-icon-button--circle" type="button" aria-label="Close"><svg lucideX></svg></button>`
);

export const Disabled: Story = show(
    `<button matIconButton type="button" aria-label="Play stærk" disabled><svg lucideVolume2></svg></button>`
);

const onWordCard = show(`
<div style="display: flex; gap: 12px">
    <button matIconButton type="button" aria-label="Play stærk"><svg lucideVolume2></svg></button>
    <button matIconButton type="button" aria-label="Save stærk"><svg lucideBookmark></svg></button>
    <button matIconButton class="lh-icon-button--circle" type="button" aria-label="Close"><svg lucideX></svg></button>
</div>`);
const plainTheme = { theme: 'plain' };

/** Always the plain theme, so it doesn't follow the toolbar. */
export const OnWordCard: Story = { ...onWordCard, globals: plainTheme };
