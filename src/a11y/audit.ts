
export interface Finding {
  rule: string;
  message: string;
}

const CONTROL_ROLES = [
  "button",
  "link",
  "textbox",
  "spinbutton",
  "checkbox",
];

export function audit(doc: Document): Finding[] {
  const findings: Finding[] = [];

  // Rule 1: The HTML document must have a language.
  if (!doc.documentElement.lang.trim()) {
    findings.push({
      rule: "html-lang",
      message: "The HTML element must have a language.",
    });
  }

  // Rule 2: The page must have exactly one main landmark.
  if (doc.querySelectorAll("main").length !== 1) {
    findings.push({
      rule: "one-main",
      message: "The page must contain exactly one main element.",
    });
  }

  // Rule 3: Heading levels must not be skipped.
  const headings = Array.from(
    doc.querySelectorAll("h1, h2, h3, h4, h5, h6"),
  );

  let previousLevel = 0;

  for (const heading of headings) {
    const level = Number(heading.tagName.substring(1));

    if (previousLevel !== 0 && level > previousLevel + 1) {
      findings.push({
        rule: "heading-order",
        message: `Heading level skipped at ${heading.tagName}.`,
      });
    }

    previousLevel = level;
  }

  // Rule 4: Interactive controls must have accessible names.
  for (const role of CONTROL_ROLES) {
    const controls = Array.from(doc.querySelectorAll(`[role="${role}"]`));

    for (const control of controls) {
      const ariaLabel = control.getAttribute("aria-label")?.trim();
      const labelledBy = control.getAttribute("aria-labelledby");
      const text = control.textContent?.trim();

      if (!ariaLabel && !labelledBy && !text) {
        findings.push({
          rule: "control-name",
          message: `A ${role} control has no accessible name.`,
        });
      }
    }
  }

  // Rule 5: Positive tabindex values are not allowed.
  if (doc.querySelector('[tabindex]:not([tabindex="0"]):not([tabindex="-1"])')) {
    findings.push({
      rule: "no-positive-tabindex",
      message: "Positive tabindex values are not allowed.",
    });
  }

  // Rule 6: Every ID must be unique.
  const ids = Array.from(doc.querySelectorAll("[id]"))
    .map((element) => element.id);

  if (new Set(ids).size !== ids.length) {
    findings.push({
      rule: "unique-ids",
      message: "Every ID in the document must be unique.",
    });
  }

  return findings;
}
