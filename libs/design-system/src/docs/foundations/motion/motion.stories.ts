import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { tokenList } from '../token-list/token-list';

const meta: Meta = { title: 'Foundations/Motion', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const story = { template: tokenList('motion-', 'transition-duration') };

export const Motion: StoryObj = { render: () => story };
