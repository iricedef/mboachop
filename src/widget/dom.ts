export function $<T extends Element>(
  selector: string,
  parent: ParentNode = document,
): T {
  const element = parent.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Element not found: ${selector}`);
  }

  return element;
}

export function cloneTemplate<T extends HTMLElement>(
  template: HTMLTemplateElement,
): T {
  return template.content.firstElementChild!.cloneNode(true) as T;
}