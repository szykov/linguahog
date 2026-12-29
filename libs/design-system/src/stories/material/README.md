# Material stories

Shows Angular Material's components with our theme, so people can see what they get and copy the markup. One file per component, such as `button.stories.ts`, titled `Material/Button`. Its docs page is generated: add `tags: ['autodocs']`.

## What the description says

The text at the top of the docs page comes from `parameters.docs.description.component`:

- what the component is for, and when to use another one instead
- if the word card may use it. It can't use overlays, such as menus, dialogs, selects and tooltips
- the classes of ours it has, such as `lh-button--danger`, with two warnings: on a container, a class also changes every matching component inside, and a class on a parent doesn't reach an overlay
- which file changes the component, and what it changes
- if our design doesn't have the component. It then shows only what the theme does, and nobody has approved the look
- links to Material's guidelines and the Angular Material docs

## Which stories

One story per kind or state, not one big grid. Use the same names in every file:

| Shows          | Names                                        |
| -------------- | -------------------------------------------- |
| The normal one | `Default`, or its kind: `Filled`, `Outlined` |
| A size         | `Small`, `Large`                             |
| A state        | `Disabled`, `Error`                          |
| Parts of it    | `WithIcon`, `WithActions`                    |
| The word card  | `OnWordCard`, if its size differs there      |

Hover, focus and pressed need no story: try them on the others.

## Writing one

- **Set `component`** in the meta, such as `component: MatButton`. ESLint asks for it.
- **Plain Material markup** in the template, which is also the snippet on the docs page. No helper that builds stories: write each one out, even when they repeat.
- **A demo component only when needed,** for state or a trigger, such as the button that opens a dialog. Keep it in the story file and don't export it. If the file gets too long for lint, move it to a file beside the story.
- **An accessible name** for everything that shows only an icon.
- **No `play` tests.** They would test Material, not our code. ESLint reports them.

Styles for a component don't go here, but in `src/styles/theme/material/components/`.
