# Foundations

Shows our values and explains how to choose one: colour, palette, typography, links and the theme itself.

One folder per topic:

```
colour/
├── colour.mdx          the docs page, written by hand
├── colour.stories.ts   the examples on it
└── colour.scss         styles for the examples only
```

## What a docs page says

1. What it is, in a sentence or two.
2. When to use it, and when not.
3. The stories, each with a sentence above it that names the class or variable it shows.
4. If the word card may use it.
5. Which file to edit to change it.
6. Links, such as to Material's guidelines.

## Show the real values

Read values from the Sass files and never copy them, or the page is wrong after the next change. `sass-values.module.scss` hands the Sass values to the stories. When you add a group of values, export it there.

Give stories titles such as `Foundations/Colour`, so they stand together in the sidebar.
