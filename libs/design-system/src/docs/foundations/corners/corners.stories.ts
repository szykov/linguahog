import type { Meta, StoryObj } from '@storybook/angular-vite';

import { TokenListComponent } from '../token-list/token-list.component';
import { tokensIn } from '../tokens';

const args = { property: 'border-radius', tokens: tokensIn('corner-') } as const;

const meta: Meta<TokenListComponent> = { title: 'Foundations/Corners', component: TokenListComponent, args };

export default meta;

export const Corners: StoryObj<TokenListComponent> = {};
