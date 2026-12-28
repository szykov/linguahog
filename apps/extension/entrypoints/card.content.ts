import { mountWordCard } from '@linguahog/card';
import { normalise } from '@linguahog/core';
import { defineContentScript } from 'wxt/utils/define-content-script';

const HOST_ID = 'linguahog-card';

export default defineContentScript({
    // The background script injects this on click. An empty `matches` keeps host permissions out of the manifest.
    matches: [],
    registration: 'runtime',
    async main() {
        document.getElementById(HOST_ID)?.dispatchEvent(new Event('close'));

        const host = document.createElement('div');
        const word = normalise(getSelection()?.toString() ?? '');

        host.id = HOST_ID;
        // `all: initial` undoes what the page sets on every `div`, such as a border. `important` beats a page that uses it too.
        host.style.cssText =
            'all: initial !important; position: fixed !important; inset: 16px 16px auto auto !important; z-index: 2147483647 !important';
        document.body.append(host);
        await mountWordCard(host, word || 'hello');
    }
});
