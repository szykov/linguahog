type Box = { readonly x: number; readonly y: number; readonly width: number };

/** The first match inside `root`. Fails the test when there is none. */
export const find = (root: Element, selector: string): Element => {
    const element = root.querySelector(selector);

    if (!element) throw new Error(`Nothing matches ${selector}`);

    return element;
};

/** The middle of an element, and its width. */
export const boxOf = (element: Element): Box => {
    const { left, top, width, height } = element.getBoundingClientRect();
    const box = { x: left + width / 2, y: top + height / 2, width };

    return box;
};

/** The space from the end of one element to the start of the next. */
export const gapBetween = (first: Element, second: Element): number => {
    return second.getBoundingClientRect().left - first.getBoundingClientRect().right;
};

/** How far apart the middles of two elements are. */
export const distanceBetween = (first: Element, second: Element): number => {
    const from = boxOf(first);
    const to = boxOf(second);

    return Math.hypot(from.x - to.x, from.y - to.y);
};
