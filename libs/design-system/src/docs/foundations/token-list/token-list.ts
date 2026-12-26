import { tokensIn } from '../tokens';
import './token-list.scss';

/** HTML for a list of Sass variables, each with a sample that has the value as `property`. */
export const tokenList = (group: string, property: string): string => {
    const rows = tokensIn(group, `$${group}`).map(([name, value]) => {
        return `
            <li class="token-list__row">
                <span class="token-list__sample" data-property="${property}" style="${property}: ${value}"></span>
                <code class="token-list__name">${name}</code>
                <code class="token-list__value">${value}</code>
            </li>`;
    });

    return `<ul class="token-list">${rows.join('')}</ul>`;
};
