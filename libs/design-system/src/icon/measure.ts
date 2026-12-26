type Middle = { readonly x: number; readonly y: number };

/** Every match inside `root`. */
export const all = (root: Element, selector: string): Element[] => Array.from(root.querySelectorAll(selector));

/** The first match inside `root`. Fails the test when there is none. */
export const find = (root: Element, selector: string): Element => {
    const element = root.querySelector(selector);

    if (!element) throw new Error(`Nothing matches ${selector}`);

    return element;
};

export const widthOf = (element: Element): number => element.getBoundingClientRect().width;

export const middleOf = (element: Element): Middle => {
    const { left, top, width, height } = element.getBoundingClientRect();
    const middle = { x: left + width / 2, y: top + height / 2 };

    return middle;
};

/** The space from the end of one element to the start of the next. */
export const gapBetween = (first: Element, second: Element): number =>
    second.getBoundingClientRect().left - first.getBoundingClientRect().right;
