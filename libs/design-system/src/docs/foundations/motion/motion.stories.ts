import type { Meta, StoryObj } from '@storybook/angular-vite';

import { tokenList } from '../token-list/token-list';

const meta: Meta = { title: 'Foundations/Motion' };

export default meta;

const story = { template: tokenList('motion-', 'transition-duration') };

export const Motion: StoryObj = { render: () => story };
