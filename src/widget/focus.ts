// The next line's Remove button, else the previous line's,
// else the Basket heading.
export function focusAfterRemoval(
  lines: HTMLElement,
  index: number,
  heading: HTMLElement,
): void {
  const rows = lines.querySelectorAll("li");
  const row = rows[index] ?? rows[index - 1];

  const target = row?.querySelector<HTMLElement>(
    '[data-action="remove"]',
  );

  (target ?? heading).focus();
}

export function connectFocus(
  root: HTMLElement,
  lines: HTMLElement,
  heading: HTMLElement,
): void {
  root.addEventListener("basketchange", (event) => {
    const customEvent = event as CustomEvent<{ kind: string; index: number }>;

    if (customEvent.detail.kind === "removed") {
      focusAfterRemoval(lines, customEvent.detail.index, heading);
    }
  });
}