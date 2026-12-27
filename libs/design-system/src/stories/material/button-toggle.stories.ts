import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const description = `
One choice out of 2 to 4, all seen at once.

### When to use it

- **Use it** to switch what a page shows, with 2 to 4 short choices.
- **For a setting that is kept,** use radio buttons.
- **For the word card's tabs,** use Joined tabs.

Always add \`hideSingleSelectionIndicator\`: our design has no check mark, and Material has no token for it. Give the group an \`aria-label\` that says what the choice is about.

### On the word card

No. The plain theme leaves it out.

### What we change

In \`src/styles/theme/material/components/_button-toggle.scss\`, with \`mat.button-toggle-overrides\`: \`height\`, \`shape\`, \`divider-color\`, which is also the border, and the colours of normal, selected and disabled choices.

### Focus

Material draws the ring inside the choice. On the selected one in light, it has only 2.2:1 against the green, where WCAG asks for 3:1. We accept that: around it, the ring has more than 7:1. No single colour works, because a ring light enough for the green can't be seen on the other choices.

### Links

- [Material Design 3: segmented buttons](https://m3.material.io/components/segmented-buttons/overview)
- [Angular Material: button toggle](https://material.angular.dev/components/button-toggle/overview)
`;

const imports = [MatButtonToggle, MatButtonToggleGroup];
const component = { component: description };
const docs = { description: component };
const parameters = { docs };

const meta: Meta<MatButtonToggleGroup> = {
    title: 'Material/Button toggle',
    component: MatButtonToggleGroup,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<MatButtonToggleGroup>;

const show = (code: string): Story => {
    const source = { code };
    const storyDocs = { source };
    const storyParameters = { docs: storyDocs };
    const content = { template: code };
    const story: Story = { parameters: storyParameters, render: () => content };

    return story;
};

export const Default: Story = show(`
<mat-button-toggle-group aria-label="Forms to show" value="both" hideSingleSelectionIndicator>
    <mat-button-toggle value="singular">Singular</mat-button-toggle>
    <mat-button-toggle value="plural">Plural</mat-button-toggle>
    <mat-button-toggle value="both">Both</mat-button-toggle>
</mat-button-toggle-group>`);

export const Disabled: Story = show(`
<mat-button-toggle-group aria-label="Forms to show" value="both" hideSingleSelectionIndicator disabled>
    <mat-button-toggle value="singular">Singular</mat-button-toggle>
    <mat-button-toggle value="plural">Plural</mat-button-toggle>
    <mat-button-toggle value="both">Both</mat-button-toggle>
</mat-button-toggle-group>`);
