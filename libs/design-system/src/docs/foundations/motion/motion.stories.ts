import type { Meta, StoryObj } from '@storybook/angular-vite';

import { TokenListComponent } from '../token-list/token-list.component';
import { tokensIn } from '../tokens';

const args = { property: 'transition-duration', tokens: tokensIn('motion-') } as const;

const meta: Meta<TokenListComponent> = { title: 'Foundations/Motion', component: TokenListComponent, args };

export default meta;

export const Motion: StoryObj<TokenListComponent> = {};
