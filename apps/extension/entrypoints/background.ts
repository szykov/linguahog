import { browser } from 'wxt/browser';
import { defineBackground } from 'wxt/utils/define-background';

const showCard = async (tabId: number): Promise<void> => {
    const target = { tabId };

    await browser.scripting.executeScript({ target, files: ['/content-scripts/card.js'] });
};

export default defineBackground(() => {
    browser.action.onClicked.addListener(({ id }) => {
        if (id === undefined) return;

        // Chrome's own pages and the Web Store refuse scripts.
        showCard(id).catch((error: unknown) => console.warn('LinguaHog cannot run on this page.', error));
    });
});
