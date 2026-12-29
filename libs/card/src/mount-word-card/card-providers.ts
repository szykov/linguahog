import type { EnvironmentProviders, Provider } from '@angular/core';
import { MAT_RIPPLE_GLOBAL_OPTIONS } from '@angular/material/core';

import { provideLucideConfig } from '@lucide/angular';

const rippleOptions = { disabled: true };

/** The line of our icons, and no ripple. For the real card and for its stories. */
export const cardProviders: (EnvironmentProviders | Provider)[] = [
    provideLucideConfig({ strokeWidth: 1.8 }),
    { provide: MAT_RIPPLE_GLOBAL_OPTIONS, useValue: rippleOptions }
];
