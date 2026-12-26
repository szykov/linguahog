import type { Meta, StoryObj } from '@storybook/angular-vite';

import { TokenListComponent } from '../token-list/token-list.component';
import { tokensIn } from '../tokens';

const args = { property: 'box-shadow', tokens: tokensIn('shadow-') } as const;

const meta: Meta<TokenListComponent> = { title: 'Foundations/Shadows', component: TokenListComponent, args };

export default meta;

export const Shadows: StoryObj<TokenListComponent> = {};
