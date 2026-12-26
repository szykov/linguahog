import values from './tokens.module.scss';

/** Name and value of the tokens whose key in `tokens.module.scss` starts with `group`. The name leaves `group` out. */
export const tokensIn = (group: string): [string, string][] => {
    const entries = Object.entries(values).filter(([key]) => key.startsWith(group));

    return entries.map(([key, value]) => [key.slice(group.length), value]);
};
