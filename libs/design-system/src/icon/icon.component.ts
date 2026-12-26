import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { IconName, IconSize } from './common/icon.type';

/** One of our icons, in the colour of the text beside it. Screen readers skip it: name the button around it instead. */
@Component({
    selector: 'lh-icon',
    templateUrl: './icon.component.html',
    styleUrl: './icon.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { 'aria-hidden': 'true' }
})
export class IconComponent {
    public readonly name = input.required<IconName>();
    public readonly size = input<IconSize>(24);
}
