# Contributing

Bug reports and ideas are welcome as issues. Report security bugs as [SECURITY.md](SECURITY.md) describes.

Code contributions need a signed contributor licence agreement. Its text is not ready yet, so pull requests from outside cannot be merged for now.

## Working on it

After `pnpm install`, download the test browser. Do it again after a Playwright update:

```sh
pnpm --filter @linguahog/card exec playwright install chromium
```

- `pnpm storybook` shows the card on its own.
- `pnpm dev` opens a browser with the extension loaded.

Before you open a pull request, run `pnpm format` and `pnpm check`.

## Claude Code

Optional. The repository enables two plugins from [szykov/claude-plugins](https://github.com/szykov/claude-plugins), but each clone has to install them once:

```sh
claude plugin install git-flow@szykov --scope project
claude plugin install code-standards@szykov --scope project
```

## Dependencies

- Versions are exact. Shared ones are in the catalog in `pnpm-workspace.yaml`.
- A release must be 7 days old before it can be installed. Only `lint-suite` is exempt.
- Install scripts are blocked. Allow one in `allowBuilds` only if something breaks without it, and say why.
