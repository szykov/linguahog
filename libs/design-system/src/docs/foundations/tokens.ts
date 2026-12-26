import values from './tokens.module.scss';

/** The tokens whose key in `tokens.module.scss` starts with `group`: name and value, with `prefix` in place of `group`. */
export const tokensIn = (group: string, prefix = ''): [string, string][] => {
    const entries = Object.entries(values).filter(([key]) => key.startsWith(group));

    return entries.map(([key, value]) => [`${prefix}${key.slice(group.length)}`, value]);
};
