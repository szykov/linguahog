# Contributing

Bug reports and ideas are welcome as issues. Report security bugs as [SECURITY.md](SECURITY.md) describes.

Code contributions need a signed contributor licence agreement. Its text is not ready yet, so pull requests from outside cannot be merged for now.

## Working on it

After `pnpm install`, download the test browser. One download serves every library. Do it again after a Playwright update:

```sh
pnpm exec playwright install chromium
```

- `pnpm storybook` shows the design system. Start with its **Start here** page.
- `pnpm storybook:card` shows the card on its own.
- `pnpm storybook:ui` shows our own shared components.
- `pnpm dev` opens a browser with the extension loaded.

Before you open a pull request, run `pnpm format` and `pnpm check`.

## Claude Code

Optional. The repository enables two plugins from [szykov/claude-plugins](https://github.com/szykov/claude-plugins), but each clone has to install them once:

```sh
claude plugin install dev-flow@szykov --scope project
claude plugin install code-standards@szykov --scope project
```

## Dependencies

- Versions are exact. Shared ones are in the catalog in `pnpm-workspace.yaml`.
- A release must be 7 days old before it can be installed.
- Install scripts are blocked. Allow one in `allowBuilds` only if something breaks without it, and say why.
