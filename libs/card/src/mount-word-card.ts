import type { ApplicationRef } from '@angular/core';
import { APP_ID, createComponent, inputBinding, outputBinding } from '@angular/core';
import { ɵSharedStylesHost as SharedStylesHost, createApplication } from '@angular/platform-browser';

import { WordCardComponent } from './word-card.component';

/**
 * Angular adds the styles of components created outside the document to the page's `<head>`. Material's buttons create
 * such a component, and its styles would then restyle the page. This sends them to the card's shadow root instead.
 * Angular has no public setting for it; the `LeavesPageStylesAlone` story fails if an upgrade breaks this.
 */
const keepStylesInside = (app: ApplicationRef, shadowRoot: ShadowRoot): void => {
    const stylesHost = app.injector.get(SharedStylesHost);
    const addHost = stylesHost.addHost.bind(stylesHost);

    stylesHost.addHost = (node: Node): void => addHost(node === document.head ? shadowRoot : node);
};

/**
 * Shows the card in a shadow root on `host`. The Close button, or a `close` event on `host`, destroys the app and
 * removes `host`.
 */
export const mountWordCard = async (host: HTMLElement, word: string): Promise<ApplicationRef> => {
    // With the default ID, Angular takes over, and later deletes, the styles of a page that is itself an Angular app.
    const appId = { provide: APP_ID, useValue: 'linguahog' };
    const app = await createApplication({ providers: [appId] });
    const shadowRoot = host.attachShadow({ mode: 'open' });
    const hostElement = document.createElement('div');

    shadowRoot.append(hostElement);
    keepStylesInside(app, shadowRoot);

    const close = (): void => {
        app.destroy();
        host.remove();
    };

    host.addEventListener('close', close);

    const card = createComponent(WordCardComponent, {
        environmentInjector: app.injector,
        hostElement,
        bindings: [inputBinding('word', () => word), outputBinding('closed', close)]
    });

    app.attachView(card.hostView);

    return app;
};
