import type { Meta, StoryObj } from '@storybook/angular-vite';

import { tokenList } from '../token-list/token-list';

const meta: Meta = { title: 'Foundations/Shadows' };

export default meta;

const story = { template: tokenList('shadow-', 'box-shadow') };

export const Shadows: StoryObj = { render: () => story };
