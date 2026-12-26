import type { Meta, StoryObj } from '@storybook/angular-vite';

import { TokenListComponent } from '../token-list/token-list.component';
import { tokensIn } from '../tokens';

const args = { property: 'width', tokens: tokensIn('spacing-') } as const;

const meta: Meta<TokenListComponent> = { title: 'Foundations/Spacing', component: TokenListComponent, args };

export default meta;

export const Spacing: StoryObj<TokenListComponent> = {};
