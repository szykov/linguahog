import type { IconName } from './common/icon.type';

// A record, so the type check fails when a new icon is missing here.
const drawn: Record<IconName, true> = {
    account: true,
    add: true,
    appearance: true,
    calendar: true,
    check: true,
    'chevron-down': true,
    'chevron-left': true,
    'chevron-right': true,
    clock: true,
    close: true,
    error: true,
    languages: true,
    more: true,
    'opens-a-page': true,
    partly: true,
    play: true,
    remove: true,
    save: true,
    'save-filled': true,
    search: true,
    settings: true,
    sorted: true
};

/** Every name, for the stories. */
export const iconNames = Object.keys(drawn);
