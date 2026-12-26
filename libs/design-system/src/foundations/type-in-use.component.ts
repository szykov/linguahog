import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Shows the sizes the canvas uses, on our website and in the word card. For the Typography page only. */
@Component({
    selector: 'lh-type-in-use',
    templateUrl: './type-in-use.component.html',
    styleUrl: './type-in-use.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TypeInUseComponent {}
