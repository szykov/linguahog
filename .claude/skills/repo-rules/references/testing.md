# Testing

## testing/select-like-a-user

- **Rule:** an end-to-end test (`*.e2e.ts`) finds every element by its `data-qa`, with `getByTestId`. Set `testIdAttribute: 'data-qa'` once, in the Playwright config. No role, text, tag, class or raw `[data-qa="…"]`: a new text or another language must not break the test. Checking a text is fine, finding an element by it is not.
- **Exceptions:** `play` tests in stories. They find elements by role and name, which also checks what screen readers hear.

## ui/stable-test-ids

- **Rule:** write `data-qa` as `<feature>--<element>`, such as `settings--save`. One fixed value, used once on a page. Add it only to what an end-to-end test needs.
- **Exceptions:** the rows of a list may share one, and so may a control that every row has, such as `words--remove`. The test finds the row first, then the control inside it.
