import type { Token } from './common/token.type';
import values from './tokens.module.scss';

/** The tokens whose key in `tokens.module.scss` starts with `group`, named as code writes them. */
export const tokensIn = (group: string, prefix = `$${group}`): Token[] => {
    const entries = Object.entries(values).filter(([key]) => key.startsWith(group));

    return entries.map(([key, value]) => {
        const token = { name: `${prefix}${key.slice(group.length)}`, value };

        return token;
    });
};
