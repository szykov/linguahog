import type { Meta, StoryObj } from '@storybook/angular-vite';

import './spacing.scss';

// The page brings its own margin.
const parameters = { layout: 'fullscreen' };

const meta: Meta = { title: 'Foundations/Spacing', parameters };

export default meta;

const steps = [
    { name: '4', use: 'Label to hint' },
    { name: '8', use: 'Icon to label, chip to chip' },
    { name: '12', use: 'Inside chips and small buttons' },
    { name: '16', use: 'Inside buttons, fields and rows' },
    { name: '24', use: 'Inside panels, panel to panel' },
    { name: '32', use: 'Section to section' },
    { name: '48', use: 'Page edge' },
    { name: 'card-14', use: 'Word card only' },
    { name: 'card-20', use: 'Word card only' }
];

const rows = steps.map(({ name, use }) => {
    return `
        <div class="spacing__row">
            <span class="spacing__name">$spacing-${name}</span>
            <div class="spacing__bar spacing__bar--${name}"></div>
            <span class="spacing__quiet">${use}</span>
        </div>`;
});

const story = { template: `<div class="spacing">${rows.join('')}</div>` };

export const Spacing: StoryObj = { render: () => story };
