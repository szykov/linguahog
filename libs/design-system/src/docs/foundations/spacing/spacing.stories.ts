import type { Meta, StoryObj } from '@storybook/angular-vite';

import { tokenList } from '../token-list/token-list';

const meta: Meta = { title: 'Foundations/Spacing' };

export default meta;

const story = { template: tokenList('spacing-', 'width') };

export const Spacing: StoryObj = { render: () => story };
