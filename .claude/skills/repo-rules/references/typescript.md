# TypeScript

## repo/fixed-values-in-capitals

- **Look for:** a fixed value at the top of a `.ts` file, such as a number, a text or a list, in camelCase.
- **Rule:** write it in UPPER_CASE: `FULL_LOAD`, not `fullLoad`.
- **Exceptions:** functions, Angular providers and other configuration objects, and everything in `*.stories.ts`.

## repo/feature-folders

Put each file of a feature in the folder for what it does.

- **Look for:** a new or moved file of a feature, such as the settings page, in the wrong folder, or in one that lint doesn't know, such as `components/`, `services/` or `models/`.
- **Rule:** use these folders, and create only the ones you need. Each component gets a folder of its own in there, such as `settings/ui/language-list/`.
    - `feature/`: pages, and components that inject a service of ours. Look up where each injected class comes from first.
    - `ui/`: all other components, also with a form or a dialog.
    - `domain-logic/`: services with rules or state.
    - `data-access/`: only calls to an API or to the browser's storage.
    - `utils/`: pure functions.
    - `common/`: types and constants.
- **Exceptions:** `libs/design-system`, `libs/ui` and `libs/core`. Files that belong to no feature, such as `mount-word-card/`. Demo components for stories. Imports between these folders: lint checks those.
