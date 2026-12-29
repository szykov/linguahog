import type { ApplicationRef, Binding, Type } from '@angular/core';
import { APP_ID, createComponent, inputBinding } from '@angular/core';
import { ɵSharedStylesHost as SharedStylesHost, createApplication, provideCssVarNamespacing } from '@angular/platform-browser';

import { WordCardComponent } from '../word-card/word-card.component';
import cardHostStyles from './card-host.css?inline';
import { cardProviders } from './card-providers';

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
 * Shows `component` in a shadow root on `host`, in the corner of the window. A `close` event on `host` destroys the app
 * and removes `host`.
 */
export const mountInShadowRoot = async (
    host: HTMLElement,
    component: Type<unknown>,
    bindings: Binding[] = []
): Promise<ApplicationRef> => {
    // With the default ID, Angular takes over, and later deletes, the styles of a page that is itself an Angular app.
    const appId = { provide: APP_ID, useValue: 'linguahog' };
    // CSS variables pass into a shadow root. The prefix `linguahog_` keeps apart ours and those of a page with Angular Material.
    const providers = [appId, provideCssVarNamespacing(), ...cardProviders];
    const app = await createApplication({ providers });
    const shadowRoot = host.attachShadow({ mode: 'open' });
    const hostElement = document.createElement('div');
    const hostStyle = document.createElement('style');

    hostStyle.textContent = cardHostStyles;
    shadowRoot.append(hostElement, hostStyle);
    keepStylesInside(app, shadowRoot);

    host.addEventListener('close', () => {
        app.destroy();
        host.remove();
    });

    const { hostView } = createComponent(component, { environmentInjector: app.injector, hostElement, bindings });

    app.attachView(hostView);

    return app;
};

/** Shows the card in a shadow root on `host`. Escape, a click outside it, or a `close` event on `host` removes both. */
export const mountWordCard = async (host: HTMLElement, word: string): Promise<ApplicationRef> => {
    const app = await mountInShadowRoot(host, WordCardComponent, [inputBinding('word', () => word)]);
    const listeners = new AbortController();
    // Capturing on `window` also works on a page that stops these events.
    const options = { capture: true, signal: listeners.signal };
    const close = (): boolean => host.dispatchEvent(new Event('close'));
    const isInside = (event: Event): boolean => event.composedPath().includes(host);
    let pressedInside = false;

    app.onDestroy(() => listeners.abort());
    window.addEventListener(
        'keydown',
        ({ key }) => {
            // A right click or a touch scroll sends no click. Without this, the press would count for a click made by a key.
            pressedInside = false;

            if (key === 'Escape') close();
        },
        options
    );
    window.addEventListener('pointerdown', (event) => (pressedInside = isInside(event)), options);
    window.addEventListener(
        'click',
        (event) => {
            const clickedInside = isInside(event);
            // Selecting text can start in the card and end outside it. The browser reports that as a click outside.
            const staysOpen = clickedInside || pressedInside;

            pressedInside = false;

            if (!staysOpen) close();
        },
        options
    );

    return app;
};
