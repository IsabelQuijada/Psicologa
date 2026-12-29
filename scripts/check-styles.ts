import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]);
}
const failures: string[] = [];
for (const path of walk("src")) {
  const text = readFileSync(path, "utf8");
  if (path.endsWith(".module.css") && /#[\da-f]{3,8}\b|\b\d*\.?\d+(?:px|rem|ms)\b|!important|\brgba?\(/i.test(text)) failures.push(path);
  if (path.endsWith(".tsx") && /\bstyle=\{/.test(text)) failures.push(path);
}
if (failures.length) throw new Error(`Use tokens, not arbitrary styles: ${failures.join(", ")}`);
console.log("Component styles use tokens; no inline presentation styles found.");
