import type { Meta, StoryObj } from '@storybook/angular-vite';

const meta: Meta = { title: 'Foundations/Link' };

export default meta;

const template = `<p>From <a class="lh-link" href="https://en.wiktionary.org">Wiktionary</a>, the free dictionary.</p>`;
const source = { code: template };
const docs = { source };
const parameters = { docs };
const content = { template };

export const Default: StoryObj = { parameters, render: () => content };
