import type { Meta, StoryObj } from '@storybook/angular-vite';
import type { Globals } from 'storybook/internal/types';

import { sassValues } from '../sass-values';
import './colour.scss';

type Colour = { readonly names: string[]; readonly css: string; readonly light: string; readonly dark: string };
type ColourTable = { readonly title: string; readonly colours: Colour[] };

const meta: Meta = { title: 'Foundations/Colour' };

export default meta;

const template = `
    @for (table of tables; track table.title) {
        <table class="colour-table">
            <caption>{{ table.title }}</caption>
            <thead>
                <tr><th scope="col">Name</th><th scope="col">{{ mode === 'dark' ? 'Dark' : 'Light' }}</th></tr>
            </thead>
            <tbody>
                @for (colour of table.colours; track colour.names[0]) {
                    <tr>
                        <th scope="row">
                            @for (name of colour.names; track name) {
                                <code>{{ name }}</code>
                            }
                        </th>
                        <td class="colour-table__value">
                            <span class="colour-table__swatch" [style.background]="colour.css"></span>{{ colour[mode] }}
                        </td>
                    </tr>
                }
            </tbody>
        </table>
    }`;

type Story = ReturnType<NonNullable<StoryObj['render']>>;

// The swatches follow the toolbar by themselves. The heading and the values are text, so they need the mode.
const show = (tables: ColourTable[], globals: Globals): Story => {
    const mode = globals['colorScheme'] === 'dark' ? 'dark' : 'light';
    const props = { tables, mode };
    const content = { template, props };

    return content;
};

const toColour = (names: string[], css: string, value: string): Colour => {
    // Every value is `light-dark(light, dark)`.
    const [light = '', dark = ''] = value.match(/rgba?\([^)]*\)|#[\da-f]+/gu) ?? [];

    const colour = { names, css, light, dark };

    return colour;
};

const roles = sassValues('role');
const rolesWithVariable = new Set(sassValues('variable').map(([role]) => role));

/** The name for stylesheets, if the role has a Sass variable, then the one for templates. */
const namesOf = (role: string): string[] => {
    const cssName = `--mat-sys-${role}`;
    const hasVariable = rolesWithVariable.has(role);

    if (!hasVariable) return [cssName];

    return [`color.$${role}`, cssName];
};

/** The first word that is in the name of a role decides its table, so `on-primary-fixed` is in Fixed. */
const familyOf = (role: string): string => {
    const families = ['fixed', 'inverse', 'primary', 'secondary', 'tertiary', 'error'];

    return families.find((family) => role.includes(family)) ?? 'surface, text and lines';
};

const roleTables = Object.entries(Object.groupBy(roles, ([role]) => familyOf(role))).map(([title, family = []]): ColourTable => {
    const colours = family.map(([role, value]) => toColour(namesOf(role), `var(--mat-sys-${role})`, value));

    const table = { title, colours };

    return table;
});

export const MaterialRoles: StoryObj = { render: (_args, { globals }) => show(roleTables, globals) };

const ownColours = sassValues('own').map(([name, value]) => toColour([`color.$${name}`], value, value));
const ownTables: ColourTable[] = [{ title: 'Our own', colours: ownColours }];

export const OwnColours: StoryObj = { render: (_args, { globals }) => show(ownTables, globals) };
