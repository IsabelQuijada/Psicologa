import { mkdirSync, writeFileSync } from "node:fs";
import { tokens, breakpoints } from "../src/design/tokens";
mkdirSync("src/styles", { recursive: true });
writeFileSync("src/styles/tokens.generated.css", `/* Generated from src/design/tokens.ts. Do not edit. */\n:root {\n${Object.entries(tokens).map(([key, value]) => `  --${key}: ${value};`).join("\n")}\n}\n`);
writeFileSync("src/styles/breakpoints.generated.json", JSON.stringify(breakpoints, null, 2) + "\n");
writeFileSync("src/styles/media.generated.css", Object.entries(breakpoints).map(([name, value]) => `@custom-media --bp-${name} (min-width: ${value});`).join("\n") + "\n");
