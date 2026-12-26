import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { sassValues } from '../sass-values';
import './colour.scss';
import materialTheme from './material-theme.scss?inline';

type Colour = { readonly name: string; readonly variable: string; readonly light: string; readonly dark: string };
type ColourTable = { readonly title: string; readonly colours: Colour[] };

const meta: Meta = { title: 'Foundations/Colour' };

export default meta;

const template = `
    @for (table of tables; track table.title) {
        <table class="colour-table">
            <caption>{{ table.title }}</caption>
            <thead>
                <tr><th scope="col">Name</th><th scope="col">Light</th><th scope="col">Dark</th></tr>
            </thead>
            <tbody>
                @for (colour of table.colours; track colour.name) {
                    <tr>
                        <th scope="row"><code>{{ colour.name }}</code></th>
                        <td class="colour-table__value" data-scheme="light">
                            <span class="colour-table__swatch" [style.background]="colour.variable"></span>{{ colour.light }}
                        </td>
                        <td class="colour-table__value" data-scheme="dark">
                            <span class="colour-table__swatch" [style.background]="colour.variable"></span>{{ colour.dark }}
                        </td>
                    </tr>
                }
            </tbody>
        </table>
    }`;

const toColour = (name: string, value: string): Colour => {
    // Every value is `light-dark(light, dark)`.
    const [light = '', dark = ''] = value.match(/rgba?\([^)]*\)|#[\da-f]+/gu) ?? [];

    const colour = { name, variable: `var(${name})`, light, dark };

    return colour;
};

const roles = sassValues('role');

// The first word that is in the name of a role decides its table, so `on-primary-fixed` is in Fixed.
const familyOf = (role: string): string => {
    const families = ['fixed', 'inverse', 'primary', 'secondary', 'tertiary', 'error'];

    return families.find((family) => role.includes(family)) ?? 'surface, text and lines';
};

const roleTables = Object.entries(Object.groupBy(roles, ([role]) => familyOf(role))).map(([title, family = []]): ColourTable => {
    const colours = family.map(([role, value]) => toColour(`--mat-sys-${role}`, value));

    const table = { title, colours };

    return table;
});

const rolesProps = { tables: roleTables };
const rolesStory = { template, props: rolesProps };

export const MaterialRoles: StoryObj = {
    render: () => rolesStory,
    play: async () => {
        const materialRoles = Array.from(materialTheme.matchAll(/--mat-sys-([\w-]+): light-dark\(/gu), ([, role]) => role);
        const ourRoles = roles.map(([role]) => role);

        // `mat.theme-overrides` ignores a name it does not know, and a new Angular Material can add a role.
        await expect(new Set(ourRoles)).toEqual(new Set(materialRoles));
    }
};

const ownColours = sassValues('own').map(([name, value]) => toColour(`--lh-${name}`, value));
const ownTables: ColourTable[] = [{ title: 'Our own', colours: ownColours }];
const ownProps = { tables: ownTables };
const ownStory = { template, props: ownProps };

export const OwnColours: StoryObj = { render: () => ownStory };
