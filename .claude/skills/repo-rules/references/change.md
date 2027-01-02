# Any change

## repo/comments

- **Look for:** a new or changed comment that takes two or more lines, repeats what the code shows, such as its numbers, or is of the wrong kind (`/** */`, `///`, `//`).
- **Rule:** "Comments" in [AGENTS.md](../../../../AGENTS.md). Suggest the shorter text in the finding.
- **Exceptions:** The length of JSDoc (`/** */` in TypeScript), and the values in its `@example`. JSDoc that only repeats the code still counts. A reason that doesn't fit on one line without losing something a reader needs. Comments the change doesn't touch.
