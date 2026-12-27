import type { Meta, StoryObj } from '@storybook/angular-vite';

const meta: Meta = { title: 'Foundations/Link' };

export default meta;

const link = { template: `<p>From <a class="lh-link" href="https://en.wiktionary.org">Wiktionary</a>, the free dictionary.</p>` };

export const Default: StoryObj = { render: () => link };
