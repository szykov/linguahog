import type { Meta, StoryObj } from '@storybook/angular-vite';

import { tokenList } from '../token-list/token-list';

const meta: Meta = { title: 'Foundations/Corners' };

export default meta;

const story = { template: tokenList('corner-', 'border-radius') };

export const Corners: StoryObj = { render: () => story };
