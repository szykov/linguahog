import values from './sass-values.module.scss';

/** Name and value of every entry in one group of `sass-values.module.scss`, such as `role`. The name leaves the group out. */
export const sassValues = (group: string): [name: string, value: string][] => {
    const prefix = `${group}__`;
    const entries = Object.entries(values).filter(([key]) => key.startsWith(prefix));

    return entries.map(([key, value]) => [key.slice(prefix.length), value]);
};
