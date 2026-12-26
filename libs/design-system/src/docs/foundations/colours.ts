import values from './colours.module.scss';

/** Name and value of the colours whose key in `colours.module.scss` starts with `group`. The name leaves `group` out. */
export const coloursIn = (group: string): [string, string][] => {
    const entries = Object.entries(values).filter(([key]) => key.startsWith(group));

    return entries.map(([key, value]) => [key.slice(group.length), value]);
};
