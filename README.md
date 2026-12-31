# LinguaHog

A browser extension that explains words on any page while you learn a language.

Early skeleton: clicking the toolbar button shows the selected word in a card. There is no dictionary yet.

## Try it

You need Node 26 and pnpm 12.

```sh
pnpm install
pnpm build
```

In Chrome, open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and pick `apps/extension/.output/chrome-mv3`.

Then select a word on any page and click the LinguaHog button in the toolbar.

## Projects

- [Extension](apps/extension): the browser extension itself
- [Card](libs/card): the word card it shows
- [Design system](libs/design-system): Angular Material in our style
- [UI](libs/ui): our own components that several projects use
- [Core](libs/core): language logic, without any UI

## More

- [Contributing](CONTRIBUTING.md)
- [Reporting a security bug](SECURITY.md)
- [Licence: GPL-3.0](LICENSE)
