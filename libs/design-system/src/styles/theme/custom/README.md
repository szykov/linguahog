# Custom classes

Our own classes for plain HTML, where Material has no component, and how icons sit in Material's components.

| File         | What it holds                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `_text.scss` | The look of `h1` to `h6`, and classes for the text styles we choose ourselves, such as `lh-text--body-large`                |
| `_link.scss` | `lh-link`, for a link in text                                                                                               |
| `_icon.scss` | Space and position of a Lucide icon in Material's buttons, fields, chips, menus and list rows, and of a spinner in a button |

```html
<h2 class="lh-text--headline-medium">hyggelig</h2>
<p>From <a class="lh-link" href="https://en.wiktionary.org">Wiktionary</a></p>
```

## Rules

- **One file per topic, with one mixin.** Both themes include it, so the classes work on pages and in the word card.
- **Class names start with `lh-`,** and `--` stands before the variant.
- **Don't style plain elements,** because that also changes Material's own markup. A rule for every `a` would change its link buttons. Headings are the exception: they use `:where()`, so any class is stronger. `_icon.scss` only touches an `svg` or a spinner with one of Material's icon attributes, or its holder.
- **Text classes set no colour.** The text keeps the colour of what it stands in.

## What goes elsewhere

- A change to a Material component, also when it needs a class: `material/components/`.
- Anything with a template or behaviour is a component: `libs/ui` if more than one project uses it, otherwise the project that does.
- Helper classes for margins or layout: nowhere. Write that in the styles of the component, with `spacing.$spacing-16`.
