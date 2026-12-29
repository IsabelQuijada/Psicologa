import { test } from "node:test";
import assert from "node:assert/strict";
import { tokens } from "../src/design/tokens";

function luminance(hex: string) {
  const [r, g, b] = hex.match(/[\da-f]{2}/gi)!.map(part => {
    const channel = parseInt(part, 16) / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  return .2126 * r + .7152 * g + .0722 * b;
}
function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + .05) / (values[1] + .05);
}
test("warm palette preserves AA text contrast across light surfaces", () => {
  const backgrounds = ["color-background-page", "color-background-surface", "color-background-subtle", "color-background-editorial"] as const;
  const foregrounds = ["color-text-primary", "color-text-secondary", "color-link", "color-accent"] as const;
  for (const bg of backgrounds) for (const fg of foregrounds) {
    assert.ok(contrast(tokens[bg], tokens[fg]) >= 4.5, `${fg} on ${bg} must meet 4.5:1`);
  }
  for (const bg of ["color-primary", "color-primary-hover"] as const) {
    assert.ok(contrast(tokens[bg], tokens["color-on-primary"]) >= 4.5);
  }
});

type TokenName = keyof typeof tokens;
function resolve(name: TokenName): string {
  const value = tokens[name];
  const reference = /^var\(--(.+)\)$/.exec(value);
  return reference ? resolve(reference[1] as TokenName) : value;
}

test("component color roles retain legibility, not just the base palette", () => {
  const pairs: [TokenName, TokenName][] = [
    ["color-navigation", "color-background-page"],
    ["color-eyebrow", "color-background-subtle"],
    ["color-art-caption", "color-art-background"],
    ["color-art-caption", "color-art-circle"],
    ["color-text-primary", "color-portrait-background"],
    ["color-text-secondary", "color-cta-background"],
    ["color-text-primary", "color-footer-background"],
    ["color-text-secondary", "color-footer-background"],
    ["color-link", "color-footer-background"],
    ["color-focus", "color-footer-background"],
    ["color-text-primary", "color-footer-support"],
    ["color-text-secondary", "color-footer-support"],
    ["color-link", "color-footer-support"],
    ["color-link", "color-background-subtle"],
    ["color-link", "color-cta-background"],
    ["color-text-primary", "color-decoration-butter"],
  ];
  for (const [fg, bg] of pairs) {
    assert.ok(contrast(resolve(fg), resolve(bg)) >= 4.5, `${fg} on ${bg} must meet 4.5:1`);
  }
});

test("control boundaries and focus remain distinguishable on light surfaces", () => {
  for (const bg of ["color-background-page", "color-background-surface", "color-background-subtle", "color-background-editorial"] as const) {
    for (const fg of ["color-control-border", "color-focus"] as const) {
      assert.ok(contrast(tokens[bg], tokens[fg]) >= 3, `${fg} on ${bg} must meet 3:1`);
    }
  }
});
