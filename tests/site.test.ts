import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tokens, breakpoints } from "../src/design/tokens";
import { whatsappUrl } from "../src/lib/whatsapp";
import { site, navigation } from "../src/config/site";
import { faqs, professionals } from "../src/content/site";

test("WhatsApp uses one approved number and a neutral encoded message", () => {
  const url = new URL(whatsappUrl());
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, `/${site.contact.international}`);
  assert.equal(url.searchParams.get("text"), site.contact.message);
});
test("tokens and generated output stay synchronized", () => {
  const css = readFileSync("src/styles/tokens.generated.css", "utf8");
  for (const [name, value] of Object.entries(tokens)) assert.ok(css.includes(`--${name}: ${value};`));
  assert.deepEqual(JSON.parse(readFileSync("src/styles/breakpoints.generated.json", "utf8")), breakpoints);
});
test("navigation and content IDs are unique", () => {
  for (const ids of [navigation.map(item => item.href), faqs.map(item => item.id), professionals.map(item => item.id)]) assert.equal(new Set(ids).size, ids.length);
});
test("review mode is on until publication is explicitly approved", () => {
  assert.equal(site.review, true);
  assert.ok(readFileSync("src/app/layout.tsx", "utf8").includes("index: false"));
});
