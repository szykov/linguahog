# Fonts

The font files we host ourselves, and the mixins that load them. Today that means Literata, for big titles on pages. All other text uses the computer's font, which needs no file.

| File             | What it is                                                          |
| ---------------- | ------------------------------------------------------------------- |
| `_literata.scss` | The mixin `literata`, with one `@font-face` for each file           |
| `*.woff2`        | One file per alphabet, such as `literata-cyrillic-600-normal.woff2` |
| `LICENSE`        | The licence of the font. It must stay beside the files              |

## Rules

- **Nothing loads from another server,** Google Fonts included.
- **Only for pages.** Never include these mixins in the word card.
- **One file per alphabet,** with its `unicode-range`. The browser then downloads only the alphabets a page shows.
- **Only the weights we use.** Each one is another download.
- **`font-display: swap`,** so text shows at once, in the next font of the stack.

## Adding a font

1. Put the `woff2` files and the licence here. With more than one font, give each its own folder.
2. Write a mixin with an `@font-face` for each file, and note in a comment where the files come from and their version.
3. Add the name to the font stack in `primitives/_typeface.scss`, with fonts to fall back on.
